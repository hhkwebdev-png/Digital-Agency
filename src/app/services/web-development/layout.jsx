
import React from "react";

const pageTitle =
  "Web Development Services | Custom Business Websites";

const pageDescription =
  "Explore professional web development services, including custom business websites, responsive web design, e-commerce development, React and Next.js applications, API integration, and website maintenance.";

const pageUrl =
  "https://digital-agency-rouge-sigma.vercel.app/services/web-development";

export const metadata = {
  title: pageTitle,
  description: pageDescription,

  alternates: {
    canonical: pageUrl,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    siteName: "AI Digital Agency",
    type: "website",
    images: [
      {
        url: "/Website-Engineered.jpg",
        width: 1200,
        height: 630,
        alt: "Professional web development services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/Website-Engineered.jpg"],
  },
};

export default function WebDevelopmentLayout({ children }) {
  return <>{children}</>;
}
