import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://siteflow.tech"),
  title: {
    default: "Siteflow | Building software that removes operational complexity",
    template: "%s | Siteflow",
  },
  description:
    "Siteflow is a product ecosystem and innovation studio building focused software for operations, workflows, analytics, automation, and business growth.",
  applicationName: "Siteflow",
  keywords: [
    "Siteflow",
    "operations software",
    "workflow automation",
    "analytics software",
    "business operations",
    "SaaS products",
    "Atlas",
    "CDO",
    "Ops",
    "Signature",
  ],
  openGraph: {
    title: "Siteflow | Building software that removes operational complexity",
    description:
      "A growing ecosystem of focused products designed to simplify operations, workflows, collaboration, analytics, and business execution.",
    url: "https://siteflow.tech",
    siteName: "Siteflow",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Siteflow | Building software that removes operational complexity",
    description:
      "A premium product ecosystem for operations, workflows, analytics, automation, and business growth.",
  },
  alternates: {
    canonical: "https://siteflow.tech",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFF9F4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
