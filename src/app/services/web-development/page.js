import WebDevelopmentServicePage from "./WebDevelopmentServicePage";

export const metadata = {
  title: "Web Development Services | Custom Website Development",
  description:
    "Get professional web development services for your business. We build responsive, SEO-friendly websites, e-commerce stores, and custom web applications.",
  alternates: {
    canonical:
      "https://digital-agency-rouge-sigma.vercel.app/services/web-development",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Web Development Services | Custom Website Development",
    description:
      "Explore custom website development, responsive web design, e-commerce development, and web application solutions for your business.",
    url: "https://digital-agency-rouge-sigma.vercel.app/services/web-development",
    type: "website",
  },
};

export default function Page() {
  return <WebDevelopmentServicePage />;
}