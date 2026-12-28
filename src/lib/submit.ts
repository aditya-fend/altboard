export interface SubmissionValues {
  name: string;
  url: string;
  alternativeTo: string;
  category: string;
  pitch: string;
}

export type SubmissionField = keyof SubmissionValues;

export type SubmissionErrors = Partial<Record<SubmissionField, string>>;

export const emptySubmission: SubmissionValues = {
  name: "",
  url: "",
  alternativeTo: "",
  category: "",
  pitch: "",
};

export const PITCH_MIN = 10;
export const PITCH_MAX = 140;

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function validateSubmission(values: SubmissionValues): SubmissionErrors {
  const errors: SubmissionErrors = {};

  const name = values.name.trim();
  if (name.length < 2) {
    errors.name = "Enter the product name (at least 2 characters).";
  }

  const url = values.url.trim();
  if (!url) {
    errors.url = "Enter the product website URL.";
  } else if (!isValidHttpUrl(url)) {
    errors.url = "Use a full URL starting with http:// or https://.";
  }

  const alternativeTo = values.alternativeTo.trim();
  if (alternativeTo.length < 2) {
    errors.alternativeTo = "Name the product this is an alternative to.";
  }

  if (!values.category.trim()) {
    errors.category = "Choose a category.";
  }

  const pitch = values.pitch.trim();
  if (pitch.length < PITCH_MIN) {
    errors.pitch = `Write at least ${PITCH_MIN} characters (${pitch.length}/${PITCH_MAX}).`;
  } else if (pitch.length > PITCH_MAX) {
    errors.pitch = `Keep it to ${PITCH_MAX} characters or fewer (${pitch.length}/${PITCH_MAX}).`;
  }

  return errors;
}
