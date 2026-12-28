import { enquirySubject } from "./enquiry-message";
import { serviceByProjectType } from "./project-types";
import type { InquiryInput } from "./validation";

export async function submitFormspreeEnquiry(input: InquiryInput) {
  const formId = process.env.FORMSPREE_FORM_ID?.trim();
  if (!formId) return false;
  if (!/^[a-z0-9]+$/i.test(formId)) throw new Error("Invalid Formspree form ID.");

  const response = await fetch("https://formspree.io/f/" + formId, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({
      _subject: enquirySubject,
      name: input.fullName,
      email: input.email,
      phone: input.mobile,
      project_type: input.projectType,
      service: serviceByProjectType[input.projectType],
      project_location: input.location,
      budget: input.budget || undefined,
      construction_area: input.constructionArea || undefined,
      message: input.message || undefined,
    }),
    signal: AbortSignal.timeout(10000),
    redirect: "error",
  });

  if (!response.ok) throw new Error("Formspree rejected the enquiry with status " + response.status);
  return true;
}
