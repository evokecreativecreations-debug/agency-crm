import type { MetadataRoute } from "next";

/**
 * PWA manifest. This is what makes "Add to Home Screen" work properly
 * on iPhone and turns this into an installable app instead of just a website.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EvokeFlow CRM",
    short_name: "EvokeFlow",
    description: "From first inquiry to final payment.",
    id: "/",
    scope: "/",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#F4F7F4",
    theme_color: "#102722",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
