import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Anjeli Henna Madiun",
    short_name: "Anjeli Henna",
    description: "Jasa henna pengantin, henna pesta, nail art, dan nail extension di Madiun.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf5ee",
    theme_color: "#5a2a18",
    lang: "id",
  };
}
