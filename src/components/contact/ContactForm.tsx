"use client";

import { useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, Info, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";

export const inquiryTypes = [
  "Advertiser Partnership",
  "Media Buying",
  "Lead Generation",
  "Business Inquiry",
  "Other",
] as const;

type InquiryType = (typeof inquiryTypes)[number];

type FormValues = {
  fullName: string;
  workEmail: string;
  company: string;
  phone: string;
  inquiryType: InquiryType | "";
  message: string;
};

type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const initialValues: FormValues = {
  fullName: "",
  workEmail: "",
  company: "",
  phone: "",
  inquiryType: "",
  message: "",
};

const MESSAGE_MIN = 20;
const MESSAGE_MAX = 2000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9\s().-]{7,20}$/;

const fieldOrder: FieldName[] = ["fullName", "workEmail", "company", "phone", "inquiryType", "message"];

function validateField(name: FieldName, values: FormValues): string | undefined {
  const value = values[name].trim();
  switch (name) {
    case "fullName":
      if (!value) return "Please enter your full name.";
      if (value.length < 2) return "Name must be at least 2 characters.";
      return undefined;
    case "workEmail":
      if (!value) return "Please enter your work email.";
      if (!EMAIL_PATTERN.test(value)) return "Please enter a valid email address, e.g. name@company.com.";
      return undefined;
    case "company":
      if (!value) return "Please enter your company name.";
      return undefined;
    case "phone":
      if (value && !PHONE_PATTERN.test(value)) return "Please enter a valid phone number or leave this field blank.";
      return undefined;
    case "inquiryType":
      if (!value) return "Please choose an inquiry type.";
      return undefined;
    case "message":
      if (!value) return "Please tell us a little about your inquiry.";
      if (value.length < MESSAGE_MIN) return `Please add a bit more detail (at least ${MESSAGE_MIN} characters).`;
      if (value.length > MESSAGE_MAX) return `Please keep your message under ${MESSAGE_MAX} characters.`;
      return undefined;
  }
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  for (const name of fieldOrder) {
    const error = validateField(name, values);
    if (error) errors[name] = error;
  }
  return errors;
}

const labels: Record<FieldName, string> = {
  fullName: "Full Name",
  workEmail: "Work Email",
  company: "Company Name",
  phone: "Phone Number",
  inquiryType: "Inquiry Type",
  message: "Message",
};

/**
 * Frontend-only demonstration. Simulates latency, then shows a demo success state.
 * Nothing is transmitted — no API, email or third-party service is called.
 */
function simulateDemoSubmission(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 1400));
}

const inputBase =
  "block w-full rounded-lg border bg-deep px-4 text-base text-stone placeholder:text-stone-mute/75 transition-colors duration-200 focus:outline-none focus-visible:outline-none focus:border-sand focus:ring-1 focus:ring-sand disabled:opacity-60";

export function ContactForm() {
  const formId = useId();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submittedName, setSubmittedName] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const fieldId = (name: FieldName) => `${formId}-${name}`;
  const errorId = (name: FieldName) => `${formId}-${name}-error`;

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const name = event.target.name as FieldName;
    const next = { ...values, [name]: event.target.value } as FormValues;
    setValues(next);
    if (touched[name] || status === "error") {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, next) }));
    }
  };

  const handleBlur = (event: { target: { name: string } }) => {
    const name = event.target.name as FieldName;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, values) }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched(Object.fromEntries(fieldOrder.map((name) => [name, true])));

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setStatus("submitting");
    try {
      await simulateDemoSubmission();
      setSubmittedName(values.fullName.trim().split(/\s+/)[0] ?? "");
      setStatus("success");
      setValues(initialValues);
      setTouched({});
      requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setStatus("idle");
    setErrors({});
  };

  const errorList = fieldOrder.filter((name) => errors[name]);
  const submitting = status === "submitting";

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="focus:outline-none"
      >
        <CheckCircle2 className="size-10 text-sand" aria-hidden="true" />
        <p className="mt-8 font-semibold text-sand">Demo submission complete</p>
        <h2 className="mt-3 text-3xl font-semibold">
          Thank you{submittedName ? `, ${submittedName}` : ""}.
        </h2>
        <p className="mt-4 max-w-lg leading-relaxed text-stone-mute">
          Your details passed validation and the demo submission flow finished successfully. Please note this form is
          a frontend demonstration only: <strong className="font-semibold text-stone">your message has not been sent</strong>{" "}
          and no data was stored or transmitted.
        </p>
        <div className="mt-8">
          <Button variant="secondary" onClick={reset}>
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} aria-describedby={`${formId}-demo`} className="relative">
      <div
        id={`${formId}-demo`}
        className="mb-8 flex gap-3 rounded-lg bg-course px-4 py-3 text-[15px] leading-relaxed text-stone"
      >
        <Info className="mt-0.5 size-4 shrink-0 text-sand" aria-hidden="true" />
        <p>
          <span className="font-semibold text-sand">Demo form.</span> This form is not yet connected to any email or
          backend service. Submitting runs a frontend demonstration only — nothing is sent.
        </p>
      </div>

      {status === "error" && errorList.length > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-8 rounded-lg bg-deep p-5 focus:outline-none"
        >
          <p className="flex items-center gap-2 font-semibold text-danger">
            <AlertCircle className="size-4" aria-hidden="true" />
            Please correct {errorList.length === 1 ? "1 field" : `${errorList.length} fields`} before submitting.
          </p>
          <ul className="mt-3 space-y-1 pl-6 text-sm">
            {errorList.map((name) => (
              <li key={name} className="list-disc text-stone-mute marker:text-danger">
                <a href={`#${fieldId(name)}`} className="underline decoration-seam underline-offset-4 hover:text-stone">
                  {labels[name]}: {errors[name]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {status === "error" && errorList.length === 0 ? (
        <div role="alert" className="mb-8 rounded-lg bg-deep p-5 text-sm text-danger">
          Something went wrong while running the demo submission. Please try again.
        </div>
      ) : null}

      <fieldset disabled={submitting} className="grid gap-6 sm:grid-cols-2">
        <legend className="sr-only">Your details</legend>
        <Field name="fullName" label={labels.fullName} required error={touched.fullName ? errors.fullName : undefined} id={fieldId("fullName")} errorId={errorId("fullName")}>
          {(props) => (
            <input
              {...props}
              type="text"
              autoComplete="name"
              placeholder="Jane Smith"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={cn(inputBase, "h-13", props["aria-invalid"] ? "border-danger" : "border-seam")}
            />
          )}
        </Field>
        <Field name="workEmail" label={labels.workEmail} required error={touched.workEmail ? errors.workEmail : undefined} id={fieldId("workEmail")} errorId={errorId("workEmail")}>
          {(props) => (
            <input
              {...props}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="jane@company.com"
              value={values.workEmail}
              onChange={handleChange}
              onBlur={handleBlur}
              className={cn(inputBase, "h-13", props["aria-invalid"] ? "border-danger" : "border-seam")}
            />
          )}
        </Field>
        <Field name="company" label={labels.company} required error={touched.company ? errors.company : undefined} id={fieldId("company")} errorId={errorId("company")}>
          {(props) => (
            <input
              {...props}
              type="text"
              autoComplete="organization"
              placeholder="Company Inc."
              value={values.company}
              onChange={handleChange}
              onBlur={handleBlur}
              className={cn(inputBase, "h-13", props["aria-invalid"] ? "border-danger" : "border-seam")}
            />
          )}
        </Field>
        <Field name="phone" label={labels.phone} optional error={touched.phone ? errors.phone : undefined} id={fieldId("phone")} errorId={errorId("phone")}>
          {(props) => (
            <input
              {...props}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+1 (555) 000-0000"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              className={cn(inputBase, "h-13", props["aria-invalid"] ? "border-danger" : "border-seam")}
            />
          )}
        </Field>
        <Field name="inquiryType" label={labels.inquiryType} required error={touched.inquiryType ? errors.inquiryType : undefined} id={fieldId("inquiryType")} errorId={errorId("inquiryType")} className="sm:col-span-2">
          {(props) => (
            <div className="relative">
              <select
                {...props}
                value={values.inquiryType}
                onChange={handleChange}
                onBlur={handleBlur}
                className={cn(
                  inputBase,
                  "h-13 appearance-none pr-12",
                  values.inquiryType ? "text-stone" : "text-stone-mute",
                  props["aria-invalid"] ? "border-danger" : "border-seam",
                )}
              >
                <option value="" disabled>
                  Select an inquiry type
                </option>
                {inquiryTypes.map((type) => (
                  <option key={type} value={type} className="bg-lift text-stone">
                    {type}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-stone-mute" aria-hidden="true" />
            </div>
          )}
        </Field>
        <Field
          name="message"
          label={labels.message}
          required
          error={touched.message ? errors.message : undefined}
          id={fieldId("message")}
          errorId={errorId("message")}
          className="sm:col-span-2"
          hint={
            <span className={cn("tabular-nums", values.message.length > MESSAGE_MAX && "text-danger")}>
              {values.message.length}/{MESSAGE_MAX}
            </span>
          }
        >
          {(props) => (
            <textarea
              {...props}
              rows={6}
              placeholder="Tell us about your business, your audience and what you would like to achieve."
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              className={cn(inputBase, "resize-y py-3.5 leading-relaxed", props["aria-invalid"] ? "border-danger" : "border-seam")}
            />
          )}
        </Field>
      </fieldset>

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-stone-mute">
          <span className="text-sand" aria-hidden="true">*</span> Required fields
        </p>
        <Button type="submit" size="lg" disabled={submitting} aria-busy={submitting} className="w-full sm:w-auto">
          {submitting ? (
            <span className="flex items-center gap-2.5">
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Submitting demo…
            </span>
          ) : (
            <span className="flex items-center gap-2.5">
              Send Inquiry
            </span>
          )}
        </Button>
      </div>
      <p className="sr-only" aria-live="polite">
        {submitting ? "Submitting demo form, please wait." : ""}
      </p>
    </form>
  );
}

type ControlProps = {
  id: string;
  name: FieldName;
  required?: boolean;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
  "aria-required"?: boolean;
};

type FieldProps = {
  id: string;
  errorId: string;
  name: FieldName;
  label: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  hint?: ReactNode;
  className?: string;
  children: (props: ControlProps) => ReactNode;
};

function Field({ id, errorId, name, label, required, optional, error, hint, className, children }: FieldProps) {
  return (
    <div className={className}>
      <div className="mb-2.5 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-semibold text-stone">
          {label}
          {required ? (
            <span className="ml-1 text-sand" aria-hidden="true">
              *
            </span>
          ) : null}
          {optional ? <span className="ml-2 font-normal text-stone-mute">(optional)</span> : null}
        </label>
        {hint ? <span className="text-sm text-stone-mute">{hint}</span> : null}
      </div>
      {children({
        id,
        name,
        required,
        "aria-required": required || undefined,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
      })}
      {error ? (
        <p id={errorId} className="mt-2 flex items-start gap-1.5 text-sm text-danger">
          <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
