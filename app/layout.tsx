import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
  : undefined;

export const metadata: Metadata = {
  title: "Darlington Iroegbu | Full Stack AI Engineer",
  description:
    "Darlington Iroegbu builds business automations, API integrations, AI software, and AI product videos in Port Harcourt, Nigeria.",
  ...(siteUrl
    ? {
        metadataBase: siteUrl,
        alternates: { canonical: "/" },
        openGraph: {
          title: "Darlington Iroegbu | Full Stack AI Engineer",
          description:
            "Business automations, API integrations, AI software, and AI product videos.",
          url: siteUrl,
          siteName: "Darlington Iroegbu",
          images: [{ url: "/og-image.png", width: 500, height: 500 }],
          type: "website",
        },
        twitter: {
          card: "summary_large_image",
          title: "Darlington Iroegbu | Full Stack AI Engineer",
          description:
            "Business automations, API integrations, AI software, and AI product videos.",
          images: ["/og-image.png"],
        },
      }
    : {}),
  robots: {
    index: true,
    follow: true,
  },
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
