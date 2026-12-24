import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Khorn Molika · Full-Stack Developer",
    short_name: "Khorn Molika",
    description:
      "Portfolio of Khorn Molika, a full-stack developer at the FinTech Center of the General Secretariat of FSA.",
    start_url: "/",
    display: "standalone",
    background_color: "#fffbd3",
    theme_color: "#fffbd3",
    icons: [
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
