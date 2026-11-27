import type { NextConfig } from "next";

const REQUIRED_FORMS = [
  "NEXT_PUBLIC_FORM_SCORECARD",
  "NEXT_PUBLIC_FORM_TALK",
  "NEXT_PUBLIC_FORM_CONTACT",
] as const;

for (const key of REQUIRED_FORMS) {
  if (!process.env[key]) {
    console.warn(
      `[proleptic] Warning: ${key} is not set. The matching form will show the "not connected" message.`,
    );
  }
}

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
