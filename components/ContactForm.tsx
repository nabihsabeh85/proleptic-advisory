"use client";

import { useCallback, useState } from "react";
import { Button } from "@/components/Button";
import { TextField, TextareaField } from "@/components/FormField";
import { FormStatusMessage, NotConnectedNotice } from "@/components/FormStatus";
import { site } from "@/content/site";
import { env, fill } from "@/lib/env";
import { isValidEmail, readText, type FieldErrors, type FormPayload } from "@/lib/forms";
import { useFormSubmit } from "@/lib/useFormSubmit";

const MAX_MESSAGE = 2000;

export function ContactForm() {
  const copy = site.contact.form;
  const [count, setCount] = useState(0);

  const validate = useCallback((data: FormData): FieldErrors => {
    const errors: FieldErrors = {};
    if (!readText(data, "name")) errors.name = site.forms.requiredFieldError;
    const email = readText(data, "email");
    if (!email) errors.email = site.forms.requiredFieldError;
    else if (!isValidEmail(email)) errors.email = site.forms.emailError;
    if (!readText(data, "message")) errors.message = site.forms.requiredFieldError;
    return errors;
  }, []);

  const build = useCallback(
    (data: FormData): FormPayload => ({
      _subject: "Website contact message",
      name: readText(data, "name"),
      email: readText(data, "email"),
      company: readText(data, "company"),
      message: readText(data, "message").slice(0, MAX_MESSAGE),
      page_url: window.location.href,
    }),
    [],
  );

  const { formRef, errors, status, onSubmit, connected } = useFormSubmit({
    endpoint: env.formContact,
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
      aria-labelledby="contact-form-title"
      onReset={() => setCount(0)}
    >
      <h2 id="contact-form-title" className="text-h2">
        {copy.title}
      </h2>
      <div className="mt-8">{connected ? null : <NotConnectedNotice />}</div>
      <div className="grid gap-5">
        <TextField
          name="name"
          label={copy.fields.name}
          required
          autoComplete="name"
          error={errors.name}
        />
        <TextField
          name="email"
          type="email"
          label={copy.fields.email}
          required
          autoComplete="email"
          error={errors.email}
        />
        <TextField
          name="company"
          label={copy.fields.company}
          autoComplete="organization"
        />
        <TextareaField
          name="message"
          label={copy.fields.message}
          required
          rows={6}
          maxLength={MAX_MESSAGE}
          error={errors.message}
          hint={fill(copy.charCount, { count, max: MAX_MESSAGE })}
          onValueChange={(value) => setCount(value.length)}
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
    </form>
  );
}
