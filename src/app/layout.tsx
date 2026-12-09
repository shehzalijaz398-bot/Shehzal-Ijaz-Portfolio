import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter, Figtree, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { GlobalMotionProvider, ScrollProgressBar } from "@/components/common/MotionPrimitives";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const interDisplay = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
});

const figtreeSans = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080808" },
    { media: "(prefers-color-scheme: light)", color: "#F6F4F0" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "https://shehzalijaz.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Shehzal Ijaz | Senior Full Stack Web Developer & AI-Native Engineer",
    template: "%s | Shehzal Ijaz",
  },
  description:
    "Shehzal Ijaz – Senior Full Stack Web Developer, AI-Native Engineer, and Team Lead at DORLD (Private) Limited in Karachi, Pakistan. Building scalable web platforms, WordPress/Shopify storefronts, Laravel/PHP backends, and AI-powered engineering workflows.",
  applicationName: "Shehzal Ijaz Portfolio",
  category: "Technology",
  classification: "Software Engineering & Full Stack Web Development Portfolio",
  keywords: [
    "Shehzal Ijaz",
    "Senior Full Stack Web Developer",
    "AI-Native Engineer",
    "Team Lead",
    "DORLD Private Limited",
    "Full Stack Developer Karachi",
    "Full Stack Developer Pakistan",
    "WordPress Developer",
    "Shopify Developer",
    "Laravel Developer",
    "PHP Developer",
    "Python Developer",
    "HTML5",
    "CSS3",
    "JavaScript ES6+",
    "Bootstrap",
    "Elementor",
    "Git",
    "GitHub",
    "Cursor",
    "Google Antigravity",
    "Shopify Storefront Development",
    "Web Developer Portfolio",
  ],
  authors: [{ name: "Shehzal Ijaz", url: SITE_URL }],
  creator: "Shehzal Ijaz",
  publisher: "Shehzal Ijaz",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "profile",
    firstName: "Shehzal",
    lastName: "Ijaz",
    username: "shehzalijaz398-bot",
    locale: "en_US",
    url: SITE_URL,
    title: "Shehzal Ijaz | Senior Full Stack Web Developer & AI-Native Engineer",
    description:
      "Senior Full Stack Web Developer, AI-Native Engineer, and Team Lead building modern, scalable web applications, e-commerce storefronts, and AI-powered engineering workflows.",
    siteName: "Shehzal Ijaz Portfolio",
    images: [
      {
        url: "/images/shehzal-ijaz.jpg",
        width: 1024,
        height: 1024,
        alt: "Shehzal Ijaz - Senior Full Stack Web Developer & AI-Native Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shehzal Ijaz | Senior Full Stack Web Developer & AI-Native Engineer",
    description:
      "Senior Full Stack Web Developer, AI-Native Engineer, and Team Lead building modern, scalable digital solutions.",
    images: ["/images/shehzal-ijaz.jpg"],
    creator: "@shehzal_dev",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/images/shehzal-ijaz.jpg",
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('shehzal-portfolio-theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    var root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${interDisplay.variable} ${figtreeSans.variable} ${ibmPlexMono.variable} dark scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] font-sans antialiased selection:bg-[var(--accent-primary)] selection:text-[var(--primary-foreground)] overflow-x-clip transition-colors duration-300">
        <ThemeProvider>
          <GlobalMotionProvider>
            <ScrollProgressBar />
            {children}
          </GlobalMotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
