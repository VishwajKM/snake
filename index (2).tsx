import { createFileRoute } from "@tanstack/react-router";
import SnakeCatcher from "../game/SnakeCatcher";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Snake Catcher 3D — Physics Rescue Game" },
      {
        name: "description",
        content:
           "Rescue a python across 20 distinct, sunlit environments or race friends online with live rescue standings.",
      },
      { property: "og:title", content: "Snake Catcher 3D" },
       { property: "og:description", content: "Twenty distinct interactive environments and online rescue races with friends." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <SnakeCatcher />;
}
