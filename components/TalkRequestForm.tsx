"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Button } from "@/components/Button";
import {
  CheckboxGroup,
  SelectField,
  TextField,
  TextareaField,
} from "@/components/FormField";
import { FormStatusMessage, NotConnectedNotice } from "@/components/FormStatus";
import { site } from "@/content/site";
import { env } from "@/lib/env";
import {
  isValidEmail,
  readAll,
  readText,
  type FieldErrors,
  type FormPayload,
} from "@/lib/forms";
import { nextMonths } from "@/lib/months";
import { useFormSubmit } from "@/lib/useFormSubmit";

const noopSubscribe = () => () => {};
const monthsKey = () => nextMonths(new Date(), 6).join("|");
const serverMonthsKey = () => "";

export function TalkRequestForm() {
  const copy = site.speaking.form;
  const key = useSyncExternalStore(noopSubscribe, monthsKey, serverMonthsKey);
  const months = key ? key.split("|") : [];

  const validate = useCallback((data: FormData): FieldErrors => {
    const errors: FieldErrors = {};
    for (const name of ["name", "organization", "role"]) {
      if (!readText(data, name)) errors[name] = site.forms.requiredFieldError;
    }
    const email = readText(data, "email");
    if (!email) errors.email = site.forms.requiredFieldError;
    else if (!isValidEmail(email)) errors.email = site.forms.emailError;
    return errors;
  }, []);

  const build = useCallback(
    (data: FormData): FormPayload => ({
      _subject: `Talk request: ${readText(data, "organization")}`,
      name: readText(data, "name"),
      organization: readText(data, "organization"),
      role: readText(data, "role"),
      email: readText(data, "email"),
      phone: readText(data, "phone"),
      group_type: readText(data, "groupType"),
      expected_attendance: readText(data, "attendance"),
      preferred_months: readAll(data, "months").join(", "),
      notes: readText(data, "notes"),
      page_url: window.location.href,
    }),
    [],
  );

  const { formRef, errors, status, onSubmit, connected } = useFormSubmit({
    endpoint: env.formTalk,
    validate,
    build,
  });

  return (
    <form
      ref={formRef}
      onSubmit={(event) => {
        void onSubmit(event);
      }}
      noValidate
      aria-labelledby="talk-form-title"
    >
      <h2 id="talk-form-title" className="text-h2">
        {copy.title}
      </h2>
      <div className="mt-8">{connected ? null : <NotConnectedNotice />}</div>
      <div className="grid gap-5 md:grid-cols-2">
        <TextField
          name="name"
          label={copy.fields.name}
          required
          autoComplete="name"
          error={errors.name}
        />
        <TextField
          name="organization"
          label={copy.fields.organization}
          required
          autoComplete="organization"
          error={errors.organization}
        />
        <TextField
          name="role"
          label={copy.fields.role}
          required
          autoComplete="organization-title"
          error={errors.role}
        />
        <TextField
          name="email"
          type="email"
          label={copy.fields.email}
          required
          autoComplete="email"
          error={errors.email}
        />
        <TextField name="phone" type="tel" label={copy.fields.phone} autoComplete="tel" />
        <SelectField
          name="groupType"
          label={copy.fields.groupType}
          options={copy.groupTypes}
          placeholder={copy.selectPlaceholder}
        />
        <SelectField
          name="attendance"
          label={copy.fields.attendance}
          options={copy.attendance}
          placeholder={copy.selectPlaceholder}
        />
        {months.length > 0 ? (
          <CheckboxGroup name="months" legend={copy.fields.months} options={months} />
        ) : (
          <div aria-hidden="true" className="min-h-[200px]" />
        )}
        <TextareaField
          name="notes"
          label={copy.fields.notes}
          rows={4}
          className="md:col-span-2"
        />
      </div>
      <Button
        type="submit"
        disabled={status === "sending"}
        className="mt-8 w-full sm:w-auto"
      >
        {status === "sending" ? site.forms.sending : copy.submit}
      </Button>
      <FormStatusMessage
        status={status}
        success={copy.success}
        hasErrors={Object.keys(errors).length > 0}
      />
      <p className="mt-8">
        {copy.talkFirst}{" "}
        <a
          className="link font-semibold"
          href={env.bookingTalk}
          {...(/^https?:/i.test(env.bookingTalk)
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {copy.talkFirstLink}
          {/^https?:/i.test(env.bookingTalk) ? (
            <span className="sr-only"> {site.brand.opensInNewTab}</span>
          ) : null}
        </a>
      </p>
    </form>
  );
}
