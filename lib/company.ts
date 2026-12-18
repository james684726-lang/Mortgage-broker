/**
 * Single source of truth for company contact details.
 *
 * IMPORTANT: Only enter values the client has approved. Any field left as
 * `null` is hidden everywhere on the site (header bar, footer, Contact page).
 *
 * Pending client confirmation (as of Dec 2026):
 *   - phone   (site previously showed both (888) 377-1265 and +1 (800) 555-1234)
 *   - email   (site previously showed support@lendpro.com and a demo address)
 *   - address (site previously showed "123 Main Street..." and an Anaheim, CA address)
 */
export type CompanyAddress = { line1: string; line2?: string };

export const company: {
  name: string;
  phone: string | null; // display format, e.g. "(800) 000-0000"
  email: string | null;
  address: CompanyAddress | null;
} = {
  name: "LendPro",
  phone: null,
  email: null,
  address: null,
};

/** tel: link built from the display phone number (digits and leading +). */
export function phoneHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  return `tel:${digits}`;
}

export const hasContactDetails = Boolean(
  company.phone || company.email || company.address
);
