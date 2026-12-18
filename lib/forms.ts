/**
 * Form submission helper.
 *
 * No backend is bundled with this site. Each form posts to an endpoint
 * configured through an environment variable (e.g. a form service or the
 * client's CRM webhook). If the variable is not set, nothing is sent and the
 * form tells the user so; a success message is shown ONLY after the endpoint
 * responds with a 2xx status.
 *
 *   NEXT_PUBLIC_CONTACT_FORM_ENDPOINT  – About Us > Contact form
 *   NEXT_PUBLIC_REVIEW_FORM_ENDPOINT   – About Us > Review Us form
 *   NEXT_PUBLIC_QUOTE_FORM_ENDPOINT    – "Get a Quick Quote" forms
 *
 * Endpoints receive a multipart/form-data POST (works with file uploads).
 */
export type FormKind = "contact" | "review" | "quote";

export type SubmitResult =
  | { status: "sent" }
  | { status: "not_configured" }
  | { status: "error"; message: string };

// Must be referenced literally so Next.js inlines them at build time.
const ENDPOINTS: Record<FormKind, string | undefined> = {
  contact: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT,
  review: process.env.NEXT_PUBLIC_REVIEW_FORM_ENDPOINT,
  quote: process.env.NEXT_PUBLIC_QUOTE_FORM_ENDPOINT,
};

export function isFormConfigured(kind: FormKind): boolean {
  return Boolean(ENDPOINTS[kind]);
}

export async function submitForm(
  kind: FormKind,
  data: Record<string, string | Blob | null | undefined>
): Promise<SubmitResult> {
  const endpoint = ENDPOINTS[kind];
  if (!endpoint) return { status: "not_configured" };

  const body = new FormData();
  body.append("formType", kind);
  for (const [key, value] of Object.entries(data)) {
    if (value === null || value === undefined || value === "") continue;
    body.append(key, value);
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      body,
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      return {
        status: "error",
        message: `The submission was not accepted (error ${res.status}). Please try again later.`,
      };
    }
    return { status: "sent" };
  } catch {
    return {
      status: "error",
      message:
        "We couldn't send your submission. Please check your connection and try again.",
    };
  }
}
