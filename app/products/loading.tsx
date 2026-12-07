import { Loader2 } from "lucide-react";

export default function ProductsLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[50vh] items-center justify-center gap-3 text-sm text-muted-foreground"
    >
      <Loader2 className="h-5 w-5 animate-spin text-primary" />
      <span>Loading product workspace…</span>
    </div>
  );
}
