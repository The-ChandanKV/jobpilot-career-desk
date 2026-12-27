import { createFileRoute } from "@tanstack/react-router";

import { OverviewPage } from "@/components/jobpilot/overview";
import { pageHead } from "@/lib/page-head";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => pageHead("Overview", "A clear, local-first view of your sample job search workspace."),
  component: OverviewPage,
});
