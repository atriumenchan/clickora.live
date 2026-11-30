import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Clickora",
    short_name: "Clickora",
    description: "Clickora counts a conversion only when it matches a click.",
    start_url: "/",
    display: "standalone",
    background_color: "#eef6f4",
    theme_color: "#0b7a6a",
    icons: [{ src: "/favicon.ico", sizes: "32x32", type: "image/x-icon" }],
  };
}
