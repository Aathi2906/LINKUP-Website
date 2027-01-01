import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
export const metadata: Metadata = {
  title: "Digital Marketing, SEO & Web Development Services India | LINKUP",

  description:
    "Grow your business with LINKUP Digital Solutions. Get professional digital marketing, SEO, web development and business solutions across India.",

  applicationName: "LINKUP Digital Solutions",

  icons: {
    icon: "/favicon.svg",
  },

  robots: {
    index: true,
    follow: true,
  },

  keywords: [
    "digital marketing services India",
    "SEO services India",
    "web development services India",
    "business digital solutions",
    "digital marketing for small businesses",
    "website development India",
    "LINKUP Digital Solutions",
  ],

  openGraph: {
    title: "LINKUP | Digital Marketing & Web Development",
    description:
      "Grow your business with digital marketing, SEO and web development solutions from LINKUP.",
    type: "website",
    siteName: "LINKUP Digital Solutions",
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title: "LINKUP Digital Solutions",
    description:
      "Digital marketing, SEO and web development solutions for growing businesses.",
  },
};

  title: "LINKUP Digital Solutions — Digital experiences that move business forward",
  description:
    "LINKUP Digital Solutions connects people, services and businesses through thoughtful web development, social media, SEO and digital marketing.",
  applicationName: "LINKUP Digital Solutions",
  icons: { icon: "/favicon.svg" },
  robots: { index: true, follow: true },
  keywords: [
    "LINKUP Digital Solutions",
    "web development",
    "social media management",
    "SEO",
    "digital marketing",
  ],
  openGraph: {
    title: "LINKUP Digital Solutions",
    description: "Connect people. Connect services. Connect businesses.",
    type: "website",
    siteName: "LINKUP Digital Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "LINKUP Digital Solutions",
    description: "Connect people. Connect services. Connect businesses.",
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={manrope.variable}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
