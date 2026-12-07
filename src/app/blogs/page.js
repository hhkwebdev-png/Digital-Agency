
import BlogsClient from "./BlogsClient";

export const metadata = {
  title: "Web Development, SEO & AI Insights | AI Digital Agency",

  description:
    "Explore practical guides on web development, web design, SEO, AI chatbots, automation, and content strategy to grow your business online.",

  alternates: {
    canonical:
      "https://digital-agency-rouge-sigma.vercel.app/blogs",
  },

  openGraph: {
    title: "Web Development, SEO & AI Insights | AI Digital Agency",

    description:
      "Explore practical guides on web development, web design, SEO, AI chatbots, automation, and content strategy to grow your business online.",

    url: "https://digital-agency-rouge-sigma.vercel.app/blogs",

    siteName: "AI Digital Agency",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Web Development, SEO & AI Insights | AI Digital Agency",

    description:
      "Practical guides on web development, web design, SEO, AI chatbots, automation, and content strategy.",
  },
};

export default function Page() {
  return <BlogsClient />;
}
