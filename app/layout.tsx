import { origin } from "@/lib/origin";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { profile, socials } from "@/data/profile";
import Navigation from "@/components/Navigation";
import "./globals.css";

const display = localFont({
  src: [
    {
      path: "./fonts/newsreader-normal.woff2",
      style: "normal",
      weight: "200 800",
    },
    {
      path: "./fonts/newsreader-italic.woff2",
      style: "italic",
      weight: "200 800",
    },
  ],
  variable: "--display",
});
const hand = localFont({
  src: "../node_modules/@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2",
  variable: "--hand",
  preload: false,
  weight: "400 700",
});
const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--inter",
  weight: "100 900",
});
const mono = localFont({
  src: "../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--mono",
  weight: "100 800",
  preload: false,
});
const title = profile.name + " — Full-stack Developer in Pune";
export const metadata: Metadata = {
  title: { default: title, template: "%s | " + profile.name },
  description: profile.summary,
  metadataBase: new URL(origin || "http://localhost:3000"),
  openGraph: {
    type: "website",
    siteName: profile.name,
    title,
    description: profile.summary,
  },
  twitter: { card: "summary_large_image" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    description: profile.summary,
    url: origin || undefined,
    sameAs: socials.map((s) => s.url),
  };
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${hand.variable} ${inter.variable} ${mono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
