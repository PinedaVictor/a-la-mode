import { createLazyFileRoute } from "@tanstack/react-router";
import { GuidePage } from "../pages/GuidePage";

// "travel-guides_" keeps this route out of /travel-guides' layout, so a
// guide renders on its own page instead of inside the index.
export const Route = createLazyFileRoute("/travel-guides_/$slug")({
  component: GuideRoute
});

function GuideRoute() {
  const { slug } = Route.useParams();
  return <GuidePage slug={slug} />;
}
