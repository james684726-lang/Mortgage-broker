/**
 * Single source of truth for company contact details and social links.
 *
 * IMPORTANT: Only enter values the client has approved. Any field left as
 * `null` is hidden everywhere on the site (header bar, footer, Contact page).
 *
 * Contact details supplied by the client on Dec 27, 2026.
 * Still pending: email address.
 */
export type CompanyAddress = { line1: string; line2?: string; mapUrl?: string };

export const company: {
  name: string;
  phone: string | null; // display format, e.g. "(800) 000-0000"
  fax: string | null;
  email: string | null;
  address: CompanyAddress | null;
  // The NMLS ID belongs to the individual loan officer, so always show it
  // together with the officer's name.
  loanOfficer: { name: string; nmls: string } | null;
  social: { linkedin: string | null; zillow: string | null };
} = {
  name: "LendPro",
  phone: "(951) 901-3195",
  fax: "(855) 732-3119",
  email: null,
  address: {
    line1: "410 Los Cerritos Center",
    line2: "Cerritos, CA 90703",
    mapUrl:
      "https://www.google.com/maps/search/410+Los+Cerritos+Center,+Cerritos,+CA+90703",
  },
  loanOfficer: { name: "Chris Hourani", nmls: "499020" },
  social: {
    linkedin: "https://www.linkedin.com/in/chris-hourani-57616528",
    zillow: "https://www.zillow.com/lender-profile/ChrisHouraniCitibank/",
  },
};

/** tel: link built from the display phone number (digits and leading +). */
export function phoneHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  return `tel:${digits}`;
}

export const hasContactDetails = Boolean(
  company.phone || company.email || company.address
);
