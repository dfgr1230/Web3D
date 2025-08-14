import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { Analytics } from "@/components/analytics";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Plataforma 3D Inmersiva - Crea experiencias interactivas",
    template: "%s | Plataforma 3D Inmersiva",
  },
  description:
    "Transforma tus imágenes en experiencias interactivas inmersivas en 2D, 3D y 360°. Crea hotspots, escenarios ramificados y analíticas avanzadas.",
  keywords: [
    "experiencias inmersivas",
    "360 grados",
    "3D",
    "hotspots",
    "interactivo",
    "educación",
    "formación",
    "museos",
    "marketing",
    "realidad virtual",
    "fotogrametría",
    "panorámica",
  ],
  authors: [{ name: "Plataforma 3D Inmersiva" }],
  creator: "Plataforma 3D Inmersiva",
  publisher: "Plataforma 3D Inmersiva",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://plataforma3d.com"),
  alternates: {
    canonical: "/",
    languages: {
      "es-ES": "/es",
      "en-US": "/en",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://plataforma3d.com",
    title: "Plataforma 3D Inmersiva - Crea experiencias interactivas",
    description:
      "Transforma tus imágenes en experiencias interactivas inmersivas en 2D, 3D y 360°.",
    siteName: "Plataforma 3D Inmersiva",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Plataforma 3D Inmersiva",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plataforma 3D Inmersiva - Crea experiencias interactivas",
    description:
      "Transforma tus imágenes en experiencias interactivas inmersivas en 2D, 3D y 360°.",
    images: ["/og-image.jpg"],
    creator: "@plataforma3d",
  },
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
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://res.cloudinary.com" />

        {/* DNS prefetch */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//res.cloudinary.com" />

        {/* Structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "Plataforma 3D Inmersiva",
              description:
                "Transforma tus imágenes en experiencias interactivas inmersivas",
              url: "https://plataforma3d.com",
              applicationCategory: "MultimediaApplication",
              operatingSystem: "Web Browser",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "EUR",
              },
              author: {
                "@type": "Organization",
                name: "Plataforma 3D Inmersiva",
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative min-h-screen bg-background">
            {children}
            <Toaster />
            <Analytics />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
