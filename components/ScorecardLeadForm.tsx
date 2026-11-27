"use client";

import { useCallback } from "react";
import { Button } from "@/components/Button";
import {
  CheckboxGroup,
  ConsentCheckbox,
  SelectField,
  TextField,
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
import { useFormSubmit } from "@/lib/useFormSubmit";
import type { Answer, LevelResult } from "@/lib/scorecard";

type ScorecardLeadFormProps = {
  score: number;
  level: LevelResult;
  answers: readonly Answer[];
};

export function ScorecardLeadForm({ score, level, answers }: ScorecardLeadFormProps) {
  const copy = site.scorecard.leadForm;

  const validate = useCallback((data: FormData): FieldErrors => {
    const errors: FieldErrors = {};
    for (const name of ["name", "company", "role"]) {
      if (!readText(data, name)) errors[name] = site.forms.requiredFieldError;
    }
    const email = readText(data, "email");
    if (!email) errors.email = site.forms.requiredFieldError;
    else if (!isValidEmail(email)) errors.email = site.forms.emailError;
    if (data.get("consent") !== "yes") errors.consent = site.forms.requiredFieldError;
    return errors;
  }, []);

  const build = useCallback(
    (data: FormData): FormPayload => {
      const payload: FormPayload = {
        _subject: `Scorecard result: Level ${level.level} (${score} of 10)`,
        name: readText(data, "name"),
        email: readText(data, "email"),
        company: readText(data, "company"),
        role: readText(data, "role"),
        company_size: readText(data, "size"),
        ai_tools: readAll(data, "tools").join(", "),
        consent: "yes",
        score: String(score),
        level: `Level ${level.level}: ${level.name}`,
        page_url: window.location.href,
      };
      answers.forEach((answer, index) => {
        payload[`q${index + 1}`] = answer ? "yes" : "no";
      });
      return payload;
    },
    [answers, level, score],
  );

  const { formRef, errors, status, onSubmit, connected } = useFormSubmit({
    endpoint: env.formScorecard,
    validate,
    build,
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="lead-form-title">
      <h3 id="lead-form-title" className="text-h3">
        {copy.title}
      </h3>
      <div className="mt-6">{connected ? null : <NotConnectedNotice />}</div>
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
          required
          autoComplete="organization"
          error={errors.company}
        />
        <TextField
          name="role"
          label={copy.fields.role}
          required
          autoComplete="organization-title"
          error={errors.role}
        />
        <SelectField
          name="size"
          label={copy.fields.size}
          options={copy.sizes}
          placeholder={copy.sizePlaceholder}
        />
        <CheckboxGroup name="tools" legend={copy.fields.tools} options={copy.tools} />
        <ConsentCheckbox name="consent" label={copy.consent} error={errors.consent} />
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
