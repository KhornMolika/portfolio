import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Khorn Molika — Software Developer & FinTech Intern",
    short_name: "Khorn Molika",
    description:
      "Portfolio of Khorn Molika, a software developer and FinTech intern in Phnom Penh.",
    start_url: "/",
    display: "standalone",
    background_color: "#f2f0ea",
    theme_color: "#f2f0ea",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
