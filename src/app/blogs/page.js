
import BlogsClient from "./BlogsClient";

const SITE_URL = "https://digital-agency-rouge-sigma.vercel.app";

export const metadata = {
  title: "Web Development, SEO & AI Insights | AI Digital Agency",
  description:
    "Explore practical guides on web development, web design, SEO, AI chatbots, automation, and content strategy to grow your business online.",
  alternates: {
    canonical: `${SITE_URL}/blogs`,
  },
  openGraph: {
    title: "Web Development, SEO & AI Insights | AI Digital Agency",
    description:
      "Explore practical guides on web development, web design, SEO, AI chatbots, automation, and content strategy to grow your business online.",
    url: `${SITE_URL}/blogs`,
    siteName: "AI Digital Agency",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development, SEO & AI Insights | AI Digital Agency",
    description:
      "Practical guides on web development, web design, SEO, AI chatbots, automation, and content strategy.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const revalidate = 3600;

async function getBlogs() {
  try {
    const baseUrl = process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : SITE_URL;

    const response = await fetch(`${baseUrl}/api/blogs`, {
      method: "GET",
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Blogs API returned ${response.status}`);
    }

    const data = await response.json();

    return Array.isArray(data.blogs) ? data.blogs : [];
  } catch (error) {
    console.error("Server blog loading error:", error);
    return [];
  }
}

export default async function Page() {
  const blogs = await getBlogs();

  return <BlogsClient initialBlogs={blogs} />;
}
