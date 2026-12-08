import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shehzal Ijaz | Senior Full Stack Web Developer & AI-Native Engineer",
    short_name: "Shehzal Ijaz",
    description:
      "Portfolio of Shehzal Ijaz — Senior Full Stack Web Developer, AI-Native Engineer, and Team Lead at DORLD (Private) Limited.",
    start_url: "/",
    display: "standalone",
    background_color: "#080808",
    theme_color: "#E85D2A",
    orientation: "portrait-primary",
    categories: ["portfolio", "technology", "web development", "software engineering"],
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
