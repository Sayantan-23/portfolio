import type { Metadata } from "next";
import { profile } from "./profile";

export const siteUrl = process.env.SITE_URL || "http://localhost:3000";
export const siteTitle = `${profile.name} — Software Engineer`;

// Next.js replaces a parent's openGraph instead of merging it, so every public page sets the whole of it here.
export function pageMetadata(path: string, description: string, title?: string): Metadata {
  const fullTitle = title ? `${title} — ${profile.name}` : siteTitle;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: profile.name,
      url: path,
      title: fullTitle,
      description,
      // Drawn from mockups/og-image.html; the command to redraw it is in that file.
      images: [{ url: "/og.png", width: 1200, height: 630, alt: siteTitle }],
    },
  };
}

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  jobTitle: profile.experience.role,
  worksFor: { "@type": "Organization", name: profile.experience.employer },
  address: { "@type": "PostalAddress", addressLocality: "Kolkata", addressCountry: "IN" },
  sameAs: [profile.github, profile.linkedin],
};
