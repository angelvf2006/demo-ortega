import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/newsreader";
import "./globals.css";
import { images, url } from "@/content/site";

const title = "Ortega Dental | Clínica dental en El Ejido, Almería";
const description = "Clínica dental en El Ejido: ortodoncia, implantes, odontopediatría y más. C/ Hermanos Lirola, 22. Teléfono 950 48 18 08.";
export const metadata: Metadata = {
  metadataBase: new URL(url), title, description, alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", locale: "es_ES", type: "website", images: [images.hero] },
};
export const viewport: Viewport = { themeColor: "#10343f" };

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es" data-scroll-behavior="smooth"><body>{children}</body></html>;
}
