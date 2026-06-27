import { Button } from "@/components/ui/button";
import { DbNotice } from "@/components/admin/DbNotice";
import { setContactLinkAction } from "@/lib/admin-actions";
import { getContactLink } from "@/lib/settings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  let contactLink: string;
  try {
    contactLink = await getContactLink();
  } catch {
    return <DbNotice />;
  }

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold">Settings</h1>
      <p className="mt-1 text-sm text-muted-ink">
        The public &ldquo;Contact Us&rdquo; button opens this link. Paste a
        Facebook Messenger, Instagram DM, or WhatsApp URL — it updates across the
        site without a redeploy.
      </p>

      <form
        action={setContactLinkAction}
        className="mt-6 max-w-2xl rounded-lg border border-gold/40 bg-cream/60 p-4"
      >
        <label htmlFor="contact-url" className="text-sm font-semibold">
          Contact Us link
        </label>
        <p className="mt-1 text-xs text-muted-ink">
          e.g. <code className="rounded bg-black/5 px-1">https://m.me/&lt;page-id&gt;</code>,{" "}
          <code className="rounded bg-black/5 px-1">https://ig.me/m/&lt;handle&gt;</code>, or{" "}
          <code className="rounded bg-black/5 px-1">https://wa.me/&lt;number&gt;</code>
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <input
            id="contact-url"
            type="url"
            name="url"
            defaultValue={contactLink}
            required
            placeholder="https://m.me/your-page-id"
            className="min-w-0 flex-1 rounded-md border border-input px-3 py-2 text-sm"
          />
          <Button type="submit" size="sm">
            Save
          </Button>
        </div>
      </form>
    </div>
  );
}
