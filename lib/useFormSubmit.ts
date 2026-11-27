"use client";

import { useCallback, useRef, useState, type FormEvent } from "react";
import { submitToFormspree, type FieldErrors, type FormPayload } from "@/lib/forms";

export type FormStatus = "idle" | "sending" | "success" | "error" | "unconfigured";

type Options = {
  endpoint: string;
  validate: (data: FormData) => FieldErrors;
  build: (data: FormData) => FormPayload;
};

export function useFormSubmit({ endpoint, validate, build }: Options) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const onSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (status === "sending") return;
      const form = event.currentTarget;
      const data = new FormData(form);

      const found = validate(data);
      setErrors(found);
      if (Object.keys(found).length > 0) {
        setStatus("idle");
        requestAnimationFrame(() => {
          form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
        });
        return;
      }

      if (!endpoint) {
        setStatus("unconfigured");
        return;
      }

      setStatus("sending");
      const result = await submitToFormspree(endpoint, build(data));
      if (result.ok) {
        form.reset();
        setStatus("success");
      } else {
        setStatus("error");
      }
    },
    [build, endpoint, status, validate],
  );

  return { formRef, errors, status, onSubmit, connected: Boolean(endpoint) };
}
