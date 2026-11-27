import type { ReactNode } from "react";
import { env } from "@/lib/env";

export function EmailText({ template }: { template: string }): ReactNode {
  const parts = template.split("{email}");
  return parts.map((part, index) => (
    <span key={index}>
      {part}
      {index < parts.length - 1 ? (
        <a className="link" href={`mailto:${env.contactEmail}`}>
          {env.contactEmail}
        </a>
      ) : null}
    </span>
  ));
}
