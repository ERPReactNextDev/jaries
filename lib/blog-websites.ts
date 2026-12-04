export const BLOG_WEBSITE_OPTIONS = [
  { label: "Disruptive Solutions Inc", value: "disruptivesolutionsinc" },
  { label: "Ecoshift Corporation", value: "ecoshiftcorporation" },
  { label: "VAH", value: "VAH" },
] as const;

function normalizeBlogWebsite(value: string): string {
  const normalized = value.toLowerCase().replace(/[^a-z0-9]/g, "");
  return normalized === "valueacquisitionsholdings" ? "vah" : normalized;
}

export function resolveBlogWebsite(value?: string): string {
  if (!value?.trim()) return BLOG_WEBSITE_OPTIONS[0].value;

  const normalized = normalizeBlogWebsite(value);
  const option = BLOG_WEBSITE_OPTIONS.find(
    (candidate) =>
      normalizeBlogWebsite(candidate.value) === normalized ||
      normalizeBlogWebsite(candidate.label) === normalized,
  );
  return option?.value ?? value;
}

export function matchesBlogWebsite(value: unknown, target: string): boolean {
  return (
    typeof value === "string" &&
    normalizeBlogWebsite(value) === normalizeBlogWebsite(target)
  );
}
