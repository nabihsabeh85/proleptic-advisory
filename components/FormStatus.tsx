import { EmailText } from "@/components/FormMessage";
import { site } from "@/content/site";
import type { FormStatus as Status } from "@/lib/useFormSubmit";

type FormStatusProps = {
  status: Status;
  success: string;
  hasErrors: boolean;
};

export function FormStatusMessage({ status, success, hasErrors }: FormStatusProps) {
  const copy = site.forms;
  let content: React.ReactNode = null;
  let tone = "border-mist bg-white text-ink";

  if (status === "success") {
    content = success;
  } else if (status === "error") {
    content = (
      <>
        <strong>{copy.errorPrefix}</strong> <EmailText template={copy.error} />
      </>
    );
    tone = "border-ink bg-white text-ink";
  } else if (status === "unconfigured") {
    content = <EmailText template={copy.notConnected} />;
    tone = "border-ink bg-white text-ink";
  } else if (hasErrors) {
    content = (
      <>
        <strong>{copy.errorPrefix}</strong> {copy.fixErrors}
      </>
    );
    tone = "border-ink bg-white text-ink";
  }

  return (
    <div aria-live="polite" aria-atomic="true">
      {content ? (
        <p className={`mt-6 rounded-control border-2 px-4 py-3 ${tone}`}>{content}</p>
      ) : null}
    </div>
  );
}

export function NotConnectedNotice() {
  return (
    <p className="text-small mb-6 rounded-control border border-mist bg-white px-4 py-3 text-ink">
      <EmailText template={site.forms.notConnected} />
    </p>
  );
}
