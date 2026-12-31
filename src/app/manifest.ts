import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shariyer Shazan | Lead Software & DevOps Engineer — YouFresh (Grovr)",
    short_name: "Shariyer Shazan",
    description:
      "Official portfolio of Shariyer Shazan — Lead Software & DevOps Engineer at YouFresh LLC leading Grovr: Health 360 (published on Google Play & App Store) and NestJS Core Contributor.",
    start_url: "/",
    display: "standalone",
    background_color: "#08090d",
    theme_color: "#38bdf8",
    icons: [
      {
        src: "/profile.jpg",
        sizes: "192x192",
        type: "image/jpeg",
      },
      {
        src: "/profile.jpg",
        sizes: "512x512",
        type: "image/jpeg",
      },
    ],
  };
}
