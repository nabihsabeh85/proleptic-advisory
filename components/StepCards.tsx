type Step = { title: string; body: string };

export function StepCards({ steps }: { steps: readonly Step[] }) {
  if (steps.length === 0) return null;
  return (
    <ol role="list" className="grid gap-6 md:grid-cols-3">
      {steps.map((step, index) => (
        <li key={step.title} className="rounded-card border border-mist bg-white p-8">
          <p
            aria-hidden="true"
            className="font-serif text-[40px] leading-none font-medium text-ink"
          >
            {index + 1}
          </p>
          <h3 className="text-h3 mt-6">
            <span className="sr-only">Step {index + 1}: </span>
            {step.title}
          </h3>
          <p className="mt-3">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
