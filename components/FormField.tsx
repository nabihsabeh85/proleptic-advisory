import type { InputHTMLAttributes, ReactNode } from "react";
import { site } from "@/content/site";

type BaseProps = {
  name: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
};

const ids = (name: string) => ({
  field: `field-${name}`,
  error: `field-${name}-error`,
  hint: `field-${name}-hint`,
});

function describedBy(name: string, error?: string, hint?: string): string | undefined {
  const parts = [hint ? ids(name).hint : null, error ? ids(name).error : null].filter(
    Boolean,
  );
  return parts.length > 0 ? parts.join(" ") : undefined;
}

function Label({
  name,
  label,
  required,
}: Pick<BaseProps, "name" | "label" | "required">) {
  return (
    <label htmlFor={ids(name).field} className="mb-2 block font-semibold text-ink">
      {label}{" "}
      <span className="text-small font-normal text-slate">
        ({required ? site.forms.required : site.forms.optional})
      </span>
    </label>
  );
}

function Meta({ name, error, hint }: Pick<BaseProps, "name" | "error" | "hint">) {
  return (
    <>
      {hint ? (
        <p id={ids(name).hint} className="text-small mt-2 text-slate">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={ids(name).error} className="text-small mt-2 font-semibold text-ink">
          <span aria-hidden="true">{site.forms.errorPrefix} </span>
          <span className="sr-only">{site.forms.errorPrefix} </span>
          {error}
        </p>
      ) : null}
    </>
  );
}

type TextFieldProps = BaseProps &
  Pick<
    InputHTMLAttributes<HTMLInputElement>,
    "type" | "autoComplete" | "maxLength" | "inputMode"
  >;

export function TextField({
  name,
  label,
  required,
  error,
  hint,
  className = "",
  type = "text",
  autoComplete,
  maxLength,
  inputMode,
}: TextFieldProps) {
  return (
    <div className={className}>
      <Label name={name} label={label} required={required} />
      <input
        id={ids(name).field}
        name={name}
        type={type}
        autoComplete={autoComplete}
        maxLength={maxLength}
        inputMode={inputMode}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, error, hint)}
        className="field-input"
      />
      <Meta name={name} error={error} hint={hint} />
    </div>
  );
}

type SelectFieldProps = BaseProps & {
  options: readonly string[];
  placeholder: string;
};

export function SelectField({
  name,
  label,
  required,
  error,
  hint,
  className = "",
  options,
  placeholder,
}: SelectFieldProps) {
  return (
    <div className={className}>
      <Label name={name} label={label} required={required} />
      <select
        id={ids(name).field}
        name={name}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, error, hint)}
        defaultValue=""
        className="field-input"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <Meta name={name} error={error} hint={hint} />
    </div>
  );
}

type TextareaFieldProps = BaseProps & {
  rows?: number;
  maxLength?: number;
  onValueChange?: (value: string) => void;
};

export function TextareaField({
  name,
  label,
  required,
  error,
  hint,
  className = "",
  rows = 5,
  maxLength,
  onValueChange,
}: TextareaFieldProps) {
  return (
    <div className={className}>
      <Label name={name} label={label} required={required} />
      <textarea
        id={ids(name).field}
        name={name}
        rows={rows}
        maxLength={maxLength}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, error, hint)}
        onChange={
          onValueChange ? (event) => onValueChange(event.currentTarget.value) : undefined
        }
        className="field-input"
      />
      <Meta name={name} error={error} hint={hint} />
    </div>
  );
}

type CheckboxGroupProps = {
  name: string;
  legend: string;
  options: readonly string[];
  error?: string;
  hint?: string;
  className?: string;
  columns?: boolean;
};

export function CheckboxGroup({
  name,
  legend,
  options,
  error,
  hint,
  className = "",
  columns = true,
}: CheckboxGroupProps) {
  return (
    <fieldset className={className} aria-describedby={describedBy(name, error, hint)}>
      <legend className="mb-2 font-semibold text-ink">
        {legend}{" "}
        <span className="text-small font-normal text-slate">({site.forms.optional})</span>
      </legend>
      <div className={columns ? "grid gap-x-6 sm:grid-cols-2" : "grid"}>
        {options.map((option) => (
          <CheckboxItem key={option} name={name} value={option} label={option} />
        ))}
      </div>
      <Meta name={name} error={error} hint={hint} />
    </fieldset>
  );
}

function CheckboxItem({
  name,
  value,
  label,
}: {
  name: string;
  value: string;
  label: ReactNode;
}) {
  const id = `field-${name}-${value.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <div className="flex items-center gap-3">
      <input
        id={id}
        type="checkbox"
        name={name}
        value={value}
        className="size-6 shrink-0 accent-ink"
      />
      <label htmlFor={id} className="flex min-h-11 flex-1 items-center">
        {label}
      </label>
    </div>
  );
}

type ConsentProps = {
  name: string;
  label: string;
  error?: string;
  className?: string;
};

export function ConsentCheckbox({ name, label, error, className = "" }: ConsentProps) {
  const id = ids(name).field;
  return (
    <div className={className}>
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          name={name}
          value="yes"
          required
          aria-required="true"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? ids(name).error : undefined}
          className="mt-1.5 size-6 shrink-0 accent-ink"
        />
        <label htmlFor={id} className="flex-1">
          {label} <span className="text-small text-slate">({site.forms.required})</span>
        </label>
      </div>
      <Meta name={name} error={error} />
    </div>
  );
}
