import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/vaksudha/LandingPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vaksudha | Learn languages through stories" },
      {
        name: "description",
        content:
          "Build real communication skills in German, Spanish, Korean, English, and Japanese through joyful, guided practice.",
      },
      { property: "og:title", content: "Vaksudha | Learn languages through stories" },
      {
        property: "og:description",
        content:
          "Build real communication skills in five languages with stories, guided practice, and a little joy each day.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <LandingPage />;
}
