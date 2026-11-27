export function nextMonths(from: Date, count: number): string[] {
  const formatter = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });
  return Array.from({ length: count }, (_, offset) =>
    formatter.format(new Date(from.getFullYear(), from.getMonth() + offset + 1, 1)),
  );
}
