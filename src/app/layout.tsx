
import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const manrope = Manrope({
subsets: ["latin"],
variable: "--font-manrope",
display: "swap",
});

export const metadata: Metadata = {
metadataBase: new URL("https://linkup-seo-test.vercel.app"),
  alternates: {
  canonical: "/",
},

verification: {
google: "9_ByyVZ-gkN_3JlJSNJCJZEJ54djg-WC0CU_2qsQfFA",
},

title: "LINKUP Digital Solutions | SEO & Digital Marketing Agency",

description:
"LINKUP Digital Solutions offers SEO, web development, social media management and digital marketing services to help businesses grow online.",

applicationName: "LINKUP Digital Solutions",

icons: {
icon: "/favicon.svg",
},

robots: {
index: true,
follow: true,
},

keywords: [
"LINKUP Digital Solutions",
"SEO company in India",
"SEO services",
"web development services",
"social media management services",
"digital marketing agency India",
"digital marketing services",
],

openGraph: {
title: "LINKUP Digital Solutions | SEO & Digital Marketing",
description:
"Grow your business online with SEO, web development, social media management and digital marketing services.",
type: "website",
siteName: "LINKUP Digital Solutions",
url: "https://linkup-seo-test.vercel.app",
},

twitter: {
card: "summary_large_image",
title: "LINKUP Digital Solutions",
description:
"SEO, web development, social media management and digital marketing services for businesses.",
},
};

export const viewport: Viewport = {
width: "device-width",
initialScale: 1,
themeColor: [
{ media: "(prefers-color-scheme: light)", color: "#f5f5f0" },
{ media: "(prefers-color-scheme: dark)", color: "#101614" },
],
};

export default function RootLayout({
children,
}: Readonly<{ children: React.ReactNode }>) {
return (
<html lang="en" suppressHydrationWarning>
<body className={manrope.variable}>
  <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "LINKUP Digital Solutions",
      url: "https://linkup-seo-test.vercel.app/",
      description:
        "LINKUP Digital Solutions offers SEO, web development, social media management and digital marketing services to help businesses grow online."
    }),
  }}
/>
<ThemeProvider>{children}</ThemeProvider>
</body>
</html>
);
}
