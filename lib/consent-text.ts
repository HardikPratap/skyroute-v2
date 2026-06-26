import { site } from "./site";

// Canonical TCPA call-back consent language. Single source of truth: rendered to
// the user (forms) AND stored server-side as the consent record, so the evidence
// provably matches what was shown. v1 is call-only (no SMS).
export const CALL_CONSENT_TEXT = `I agree that ${site.name} may contact me at this number by phone, including by autodialer. Consent is not a condition of any purchase.`;

// The exact plain-text record stored as TCPA evidence — matches what the forms
// render (which append a "See our Privacy Policy" link after CALL_CONSENT_TEXT).
export const CALL_CONSENT_RECORD = `${CALL_CONSENT_TEXT} See our Privacy Policy.`;
