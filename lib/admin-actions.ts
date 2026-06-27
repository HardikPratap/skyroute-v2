"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { clampPct } from "@/lib/deals-seed";
import { setSearchDiscountPct, setContactLink, isValidContactUrl } from "@/lib/settings";

const STATUSES = ["new", "contacted", "closed"] as const;

async function assertAdmin() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    throw new Error("unauthorized");
  }
}

export async function updateLeadStatusAction(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !STATUSES.includes(status as (typeof STATUSES)[number])) {
    throw new Error("invalid input");
  }
  await prisma.lead.update({ where: { id }, data: { status } });
  revalidatePath(`/admin/leads/${id}`);
  revalidatePath("/admin/leads");
}

export async function toggleSuppressionAction(formData: FormData) {
  await assertAdmin();
  const phone = String(formData.get("phone") ?? "");
  const suppress = String(formData.get("suppress") ?? "") === "true";
  const leadId = String(formData.get("id") ?? "");
  if (!phone) throw new Error("invalid input");

  if (suppress) {
    await prisma.suppression.upsert({
      where: { phone },
      update: {},
      create: { phone, channel: "call" },
    });
  } else {
    await prisma.suppression.deleteMany({ where: { phone } });
  }
  revalidatePath("/admin/leads");
  if (leadId) revalidatePath(`/admin/leads/${leadId}`);
}

export async function updateDealAction(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("invalid input");
  const discountPct = clampPct(Number(formData.get("discountPct")));
  const active = formData.get("active") === "on";
  const featured = formData.get("featured") === "on";
  await prisma.deal.update({
    where: { id },
    data: { discountPct, active, featured },
  });
  revalidatePath("/offers");
  revalidatePath("/admin/deals");
  revalidatePath("/");
}

/**
 * Update the public "Contact Us" link (Messenger / Instagram DM / WhatsApp).
 * Revalidates the whole site since the CTA appears in the shared layout.
 */
export async function setContactLinkAction(formData: FormData) {
  await assertAdmin();
  const url = String(formData.get("url") ?? "").trim();
  if (!isValidContactUrl(url)) throw new Error("invalid input");
  await setContactLink(url);
  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");
}

/**
 * One global discount applied everywhere: overwrites every curated deal's
 * markdown AND sets the search discount used for live-searched (ad-hoc) fares.
 */
export async function setGlobalDiscountAction(formData: FormData) {
  await assertAdmin();
  const discountPct = clampPct(Number(formData.get("discountPct")));
  await prisma.deal.updateMany({ data: { discountPct } });
  try {
    await setSearchDiscountPct(discountPct);
  } catch (err) {
    // A pre-restart dev process can hold a stale Prisma client without the
    // Setting model — don't fail the whole action; the deals still updated and
    // the search discount will save once the server is restarted.
    console.error(
      "[admin] search discount not saved — restart the dev server after the migration:",
      err
    );
  }
  revalidatePath("/offers");
  revalidatePath("/admin/deals");
  revalidatePath("/");
}
