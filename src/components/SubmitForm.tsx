import { useId, useRef, useState, type SubmitEvent } from "react";

import {
  emptySubmission,
  PITCH_MAX,
  PITCH_MIN,
  validateSubmission,
  type SubmissionErrors,
  type SubmissionField,
  type SubmissionValues,
} from "../lib/submit";

interface SubmitFormProps {
  categories: string[];
}

export default function SubmitForm({ categories }: SubmitFormProps) {
  const [values, setValues] = useState<SubmissionValues>(emptySubmission);
  const [errors, setErrors] = useState<SubmissionErrors>({});
  const [submitted, setSubmitted] = useState<SubmissionValues | null>(null);
  const fieldRefs = useRef<Partial<Record<SubmissionField, HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null>>>({});
  const baseId = useId();

  function fieldId(field: SubmissionField) {
    return `${baseId}-${field}`;
  }

  function errorId(field: SubmissionField) {
    return `${baseId}-${field}-error`;
  }

  function update(field: SubmissionField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateSubmission(values);
    setErrors(nextErrors);
    const order: SubmissionField[] = ["name", "url", "alternativeTo", "category", "pitch"];
    const firstInvalid = order.find((field) => nextErrors[field]);
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }
    setSubmitted({ ...values });
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-xl border border-line bg-surface p-6 shadow-[var(--shadow-card)] sm:p-8"
      >
        <p className="font-mono text-[11px] font-medium uppercase tracking-wide text-success">
          Demo submission captured
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight">
          {submitted.name} is queued for review
        </h2>
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">
          This is a portfolio demo, so nothing was sent to a server or stored. The form validated{" "}
          <strong className="font-semibold text-ink">{submitted.name}</strong> as an alternative to{" "}
          <strong className="font-semibold text-ink">{submitted.alternativeTo}</strong> in{" "}
          {submitted.category}.
        </p>
        <dl className="mt-4 grid gap-3 border-t border-line pt-4 text-sm sm:grid-cols-2">
          <div className="min-w-0">
            <dt className="font-mono text-[10.5px] uppercase tracking-wide text-muted">Website</dt>
            <dd className="mt-0.5 truncate font-medium">{submitted.url}</dd>
          </div>
          <div className="min-w-0">
            <dt className="font-mono text-[10.5px] uppercase tracking-wide text-muted">Pitch</dt>
            <dd className="mt-0.5 leading-relaxed text-ink/90">{submitted.pitch}</dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setValues(emptySubmission);
            setErrors({});
          }}
          className="mt-6 inline-flex h-11 items-center rounded-lg border border-line bg-surface px-4 text-[13px] font-semibold transition-colors hover:bg-sunk"
        >
          Submit another product
        </button>
      </div>
    );
  }

  const pitchLength = values.pitch.trim().length;

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="submit-form-heading"
      className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow-card)] sm:p-6"
    >
      <h2 id="submit-form-heading" className="text-lg font-semibold tracking-tight">
        Product details
      </h2>
      <p className="mt-1 text-[13px] leading-relaxed text-muted">
        All fields are required. Errors appear next to the field and focus moves to the first
        invalid one.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor={fieldId("name")} className="mb-1.5 block text-xs font-medium text-muted">
            Product name
          </label>
          <input
            ref={(element) => {
              fieldRefs.current.name = element;
            }}
            id={fieldId("name")}
            name="name"
            type="text"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? errorId("name") : undefined}
            className="h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm text-ink hover:border-line-strong aria-[invalid=true]:border-danger"
          />
          {errors.name ? (
            <p id={errorId("name")} className="mt-1.5 text-xs font-medium text-danger">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label htmlFor={fieldId("url")} className="mb-1.5 block text-xs font-medium text-muted">
            Website URL
          </label>
          <input
            ref={(element) => {
              fieldRefs.current.url = element;
            }}
            id={fieldId("url")}
            name="url"
            type="url"
            inputMode="url"
            placeholder="https://"
            value={values.url}
            onChange={(event) => update("url", event.target.value)}
            aria-invalid={errors.url ? true : undefined}
            aria-describedby={errors.url ? errorId("url") : undefined}
            className="h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm text-ink placeholder:text-muted/70 hover:border-line-strong aria-[invalid=true]:border-danger"
          />
          {errors.url ? (
            <p id={errorId("url")} className="mt-1.5 text-xs font-medium text-danger">
              {errors.url}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label htmlFor={fieldId("alternativeTo")} className="mb-1.5 block text-xs font-medium text-muted">
            Alternative to
          </label>
          <input
            ref={(element) => {
              fieldRefs.current.alternativeTo = element;
            }}
            id={fieldId("alternativeTo")}
            name="alternativeTo"
            type="text"
            value={values.alternativeTo}
            onChange={(event) => update("alternativeTo", event.target.value)}
            aria-invalid={errors.alternativeTo ? true : undefined}
            aria-describedby={errors.alternativeTo ? errorId("alternativeTo") : undefined}
            className="h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm text-ink hover:border-line-strong aria-[invalid=true]:border-danger"
          />
          {errors.alternativeTo ? (
            <p id={errorId("alternativeTo")} className="mt-1.5 text-xs font-medium text-danger">
              {errors.alternativeTo}
            </p>
          ) : null}
        </div>

        <div className="min-w-0">
          <label htmlFor={fieldId("category")} className="mb-1.5 block text-xs font-medium text-muted">
            Category
          </label>
          <select
            ref={(element) => {
              fieldRefs.current.category = element;
            }}
            id={fieldId("category")}
            name="category"
            value={values.category}
            onChange={(event) => update("category", event.target.value)}
            aria-invalid={errors.category ? true : undefined}
            aria-describedby={errors.category ? errorId("category") : undefined}
            className="h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm text-ink hover:border-line-strong aria-[invalid=true]:border-danger"
          >
            <option value="">Choose a category</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category ? (
            <p id={errorId("category")} className="mt-1.5 text-xs font-medium text-danger">
              {errors.category}
            </p>
          ) : null}
        </div>

        <div className="min-w-0 sm:col-span-2">
          <div className="mb-1.5 flex items-baseline justify-between gap-3">
            <label htmlFor={fieldId("pitch")} className="block text-xs font-medium text-muted">
              One-line pitch
            </label>
            <span
              aria-hidden="true"
              className={`font-mono text-[10.5px] ${
                pitchLength > PITCH_MAX ? "text-danger" : "text-muted"
              }`}
            >
              {pitchLength}/{PITCH_MAX}
            </span>
          </div>
          <textarea
            ref={(element) => {
              fieldRefs.current.pitch = element;
            }}
            id={fieldId("pitch")}
            name="pitch"
            rows={3}
            value={values.pitch}
            onChange={(event) => update("pitch", event.target.value)}
            aria-invalid={errors.pitch ? true : undefined}
            aria-describedby={errors.pitch ? `${errorId("pitch")} ${fieldId("pitch")}-hint` : `${fieldId("pitch")}-hint`}
            className="w-full rounded-lg border border-line bg-surface px-3 py-2.5 text-sm text-ink hover:border-line-strong aria-[invalid=true]:border-danger"
          />
          <p id={`${fieldId("pitch")}-hint`} className="mt-1.5 text-xs text-muted">
            {PITCH_MIN}–{PITCH_MAX} characters. Say what it replaces and who it is for.
          </p>
          {errors.pitch ? (
            <p id={errorId("pitch")} className="mt-1.5 text-xs font-medium text-danger">
              {errors.pitch}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-5">
        <button
          type="submit"
          className="inline-flex h-11 items-center rounded-lg bg-accent px-4 text-[13px] font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
        >
          Preview submission
        </button>
        <p className="text-xs text-muted">Demo only — no data leaves this page.</p>
      </div>
    </form>
  );
}
