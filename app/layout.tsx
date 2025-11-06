import type { Metadata } from "next";
import { Poppins, Cormorant_Garamond } from "next/font/google";
import "@/styles/globals.css";
import { QueryProvider } from "@/components/providers/query-provider";
import { LayoutClient } from "./layout-client";
import { SmoothScroll } from "@/components/smooth-scroll";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Jasmine Optique | Lunetterie d'Exception",
  description:
    "L'excellence de la lunetterie française. Découvrez notre collection exclusive de lunettes de soleil et de vue, façonnées avec passion.",
  keywords: [
    "lunettes de luxe",
    "lunettes de soleil",
    "lunettes de vue",
    "lunetterie française",
    "eyewear",
    "opticien",
    "lunettes sur mesure",
  ],
  authors: [{ name: "Jasmine Optique" }],
  creator: "Jasmine Optique",
  publisher: "Jasmine Optique",
  metadataBase: new URL("https://jasmine-optic.vercel.app"),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://jasmine-optic.vercel.app",
    title: "Jasmine Optique | L'Art de la Vision",
    description:
      "Collection exclusive de lunettes d'exception. Savoir-faire artisanal français.",
    siteName: "Jasmine Optique",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jasmine Optique | Lunetterie d'Exception",
    description: "Collection exclusive de lunettes d'exception.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${cormorant.variable} font-sans antialiased`}
      >
        <QueryProvider>
          <SmoothScroll />
          <LayoutClient>{children}</LayoutClient>
        </QueryProvider>
      </body>
    </html>
  );
}

