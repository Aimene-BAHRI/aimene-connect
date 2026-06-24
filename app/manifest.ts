import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aimene Connect",
    short_name: "Aimene",
    description: "Premium digital business card for Aimene Tourisme.",
    start_url: "/",
    display: "standalone",
    background_color: "#11284C",
    theme_color: "#11284C",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml"
      }
    ]
  };
}
