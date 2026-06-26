import { z } from "zod";
import { normalizeUsPhone } from "./phone";

export { normalizeUsPhone };

const phone = z
  .string()
  .trim()
  .refine((v) => normalizeUsPhone(v) !== null, "Enter a valid US phone number")
  .transform((v) => normalizeUsPhone(v) as string);

const emailOptional = z
  .union([z.literal(""), z.string().trim().email().max(200)])
  .optional()
  .transform((v) => (v ? v : undefined));

// Attribution is best-effort marketing data and must NEVER fail a lead write.
// Every field COERCES (slice / drop-invalid -> undefined) instead of rejecting,
// so e.g. an `android-app://` referrer from a mobile in-app browser can't 400 the
// lead. (A rejecting .max()/.refine() here would silently drop real leads.)
const tag = (max: number) =>
  z
    .string()
    .optional()
    .transform((v) => (v ? v.slice(0, max) : undefined));

const httpUrlAttr = z
  .string()
  .optional()
  .transform((v) =>
    v && /^https?:\/\//i.test(v) ? v.slice(0, 2000) : undefined
  );

const relPathAttr = z
  .string()
  .optional()
  .transform((v) => (v && v.startsWith("/") ? v.slice(0, 2000) : undefined));

const attribution = z
  .object({
    utm_source: tag(200),
    utm_medium: tag(200),
    utm_campaign: tag(200),
    utm_term: tag(200),
    utm_content: tag(200),
    gclid: tag(400),
    gbraid: tag(400),
    wbraid: tag(400),
    fbclid: tag(400),
    landingPage: relPathAttr,
    referrer: httpUrlAttr,
  })
  .partial()
  .optional();

// NOTE: consentText / consentUrl are intentionally NOT accepted from the client.
// They are pinned server-side in recordLead so the stored TCPA evidence provably
// matches what was rendered.

/** Callback modal: phone + call consent only. */
export const callbackSchema = z.object({
  phone,
  name: z.string().trim().max(120).optional(),
  callConsent: z.literal(true),
  source: z
    .enum(["callback_modal", "floating_button", "header_phone", "how_it_works"])
    .default("callback_modal"),
  attribution,
});

/** Quote form: route + dates + contact. */
export const leadSchema = z.object({
  name: z.string().trim().max(120).optional(),
  phone,
  email: emailOptional,
  fromCode: z.string().trim().toUpperCase().max(8).optional(),
  toCode: z.string().trim().toUpperCase().max(8).optional(),
  departDate: z.string().trim().max(20).optional(),
  returnDate: z.string().trim().max(20).optional(),
  cabin: z.coerce.number().int().min(1).max(4).optional(),
  pax: z.coerce.number().int().min(1).max(9).optional(),
  tripType: z.enum(["round", "oneway"]).optional(),
  callConsent: z.literal(true),
  source: z
    .enum(["quote_form", "callback_modal", "floating_button", "header_phone"])
    .default("quote_form"),
  attribution,
}).refine(
  (d) => !(d.fromCode && d.toCode && d.fromCode === d.toCode),
  { message: "Origin and destination must differ", path: ["toCode"] }
);

export type CallbackInput = z.infer<typeof callbackSchema>;
export type LeadInput = z.infer<typeof leadSchema>;
