import type { LeadSubmission } from "./submit-lead";

export type LeadFieldErrors = Partial<
  Record<
    "name" | "company" | "workEmail" | "phone" | "companyType" | "consent" | "form",
    string
  >
>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_PHONE_RE = /^(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$|^(?:\+?91[\s-]?)?0?\d{2,4}[\s-]?\d{6,8}$/;

export function validateLeadForm(
  data: Omit<LeadSubmission, "website" | "elapsedMs">
): LeadFieldErrors {
  const errors: LeadFieldErrors = {};

  if (data.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (data.company.trim().length < 2) {
    errors.company = "Please enter your company name.";
  }

  if (!EMAIL_RE.test(data.workEmail.trim())) {
    errors.workEmail = "Please enter a valid work email address.";
  }

  const trimmedPhone = data.phone.trim();
  if (trimmedPhone.length > 0 && !INDIAN_PHONE_RE.test(trimmedPhone)) {
    errors.phone = "Enter a valid Indian mobile or landline number (e.g. 98765 43210).";
  }

  if (!data.companyType) {
    errors.companyType = "Please select your company type.";
  }

  if (!data.consent) {
    errors.consent = "Please tick this box so we may contact you.";
  }

  return errors;
}

export const MIN_SUBMIT_MS = 2500;
