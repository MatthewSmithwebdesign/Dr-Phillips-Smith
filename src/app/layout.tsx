import type { Metadata } from "next";
import "@/styles/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import content from "@/data/content.json";

const siteUrl = content.settings.siteUrl || "https://your-domain.vercel.app";

export const metadata: Metadata = {
  title: content.profile.name,
  description: `${content.profile.title} - ${content.profile.tagline}`,
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: content.profile.name,
    description: `${content.profile.title}. ${content.profile.tagline}`,
    url: siteUrl,
    siteName: content.profile.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: content.profile.name,
    description: `${content.profile.title}. ${content.profile.tagline}`,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: content.profile.name,
  givenName: content.profile.name.split(" ").slice(0, -1).join(" "),
  familyName: content.profile.name.split(" ").pop(),
  jobTitle: content.profile.title,
  email: content.profile.email,
  url: siteUrl,
  sameAs: [content.settings.linkedin].filter(Boolean),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header name={content.profile.name} />
        <main id="main-content">{children}</main>
        <Footer name={content.profile.name} />
      </body>
    </html>
  );
}
