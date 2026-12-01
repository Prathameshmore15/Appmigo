import type { Metadata } from "next";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileNav, Fab } from "@/components/layout/mobile-nav";
import { ScrollRestoration } from "@/components/scroll-restoration";
import { CursorGlow } from "@/components/motion/cursor-glow";
import { PageTransition } from "@/components/motion/page-transition";
import { games } from "@/data/games";
import { company } from "@/data/company";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://appmigo.com"),
  title: {
    default: "Appmigo — Simple Mobile Experiences",
    template: "%s | Appmigo",
  },
  description:
    "Appmigo creates mobile games that bring joy and mental stimulation to millions of players worldwide.",
  keywords: [
    "Appmigo",
    "mobile games",
    "puzzle games",
    "brain training",
    "Android games",
    "iOS games",
  ],
  openGraph: {
    title: "Appmigo — Simple Mobile Experiences",
    description:
      "Appmigo creates mobile games that bring joy and mental stimulation to millions of players worldwide.",
    siteName: "Appmigo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Appmigo — Simple Mobile Experiences",
    description:
      "Appmigo creates mobile games that bring joy and mental stimulation to millions of players worldwide.",
  },
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: '/appmigo-icon.svg',
  },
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
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: company.name,
      url: "https://appmigo.com",
      logo: "https://appmigo.com/appmigo-icon.svg",
      description: company.description,
      founder: {
        "@type": "Person",
        name: company.developer,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
    ...games.map((game) => ({
      "@context": "https://schema.org",
      "@type": "MobileApplication",
      name: game.title,
      operatingSystem: "ANDROID",
      applicationCategory: "GameApplication",
      description: game.description,
      image: game.imageUrl,
      url: `https://appmigo.com/games/${game.id}`,
      downloadUrl: game.playStoreUrl,
      softwareVersion: game.version,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      ...(game.rating > 0
        ? {
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: String(game.rating),
              ratingCount: "100",
            },
          }
        : {}),
    })),
  ];

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased" id="cursor-glow-root">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <CursorGlow />
          <div className="cursor-glow-layer" aria-hidden="true" />
          <ScrollRestoration />
          <Header />
          <main className="flex-1"><PageTransition>{children}</PageTransition></main>
          <Footer />
          <MobileNav />
          <Fab />
        </ThemeProvider>
      </body>
    </html>
  );
}
