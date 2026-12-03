import localFont from "next/font/local";
import "./globals.css";

const figtree = localFont({
  src: [
    { path: "./fonts/Figtree-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/Figtree-LightItalic.ttf", weight: "300", style: "italic" },
    { path: "./fonts/Figtree-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Figtree-Italic.ttf", weight: "400", style: "italic" },
    { path: "./fonts/Figtree-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Figtree-MediumItalic.ttf", weight: "500", style: "italic" },
    { path: "./fonts/Figtree-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/Figtree-SemiBoldItalic.ttf", weight: "600", style: "italic" },
    { path: "./fonts/Figtree-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/Figtree-BoldItalic.ttf", weight: "700", style: "italic" },
    { path: "./fonts/Figtree-ExtraBold.ttf", weight: "800", style: "normal" },
    { path: "./fonts/Figtree-ExtraBoldItalic.ttf", weight: "800", style: "italic" },
    { path: "./fonts/Figtree-Black.ttf", weight: "900", style: "normal" },
    { path: "./fonts/Figtree-BlackItalic.ttf", weight: "900", style: "italic" },
  ],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Smoking Chimney | AI Development Company & AI Consulting Firm",
    template: "%s | Smoking Chimney AI",
  },
  description:
    "Smoking Chimney, an AI consulting firm & AI development company, delivers cutting-edge AI solutions & digital transformation services to elevate business performance.",
  openGraph: {
    title: "Smoking Chimney | AI Development Company & AI Consulting Firm",
    description:
      "Smoking Chimney, an AI consulting firm & AI development company, delivers cutting-edge AI solutions & digital transformation services to elevate business performance.",
    url: "https://www.smokingchimney.in",
    type: "website",
    images: [
      {
        url: "https://www.smokingchimney.in/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Smoking Chimney AI Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Smoking Chimney | AI Development Company & AI Consulting Firm",
    description:
      "Smoking Chimney, an AI consulting firm & AI development company, delivers cutting-edge AI solutions & digital transformation services to elevate business performance.",
    images: ["https://www.smokingchimney.in/twitter-image.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={figtree.variable}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Smoking Chimney AI" />
        <meta
          name="keywords"
          content="AI development, AI consulting, digital transformation, machine learning solutions, artificial intelligence services"
        />
        <meta property="og:url" content="https://www.smokingchimney.in" />
        <meta property="og:type" content="website" />
      </head>
      <body className={`${figtree.className} font-sans antialiased bg-white`}>{children}</body>
    </html>
  );
}
