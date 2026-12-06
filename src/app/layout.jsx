

import MainLayout from "../Components/layout/MainLayout";
import Particles from "../Components/particles";
import "./globals.css";
import localFont from "next/font/local";

const inter = localFont({
  src: "../../public/fonts/InterVariable.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL('https://v1.mfazil.com'),
  title: {
    default: "Mohammed Fazil | Portfolio v1",
    template: "%s | Mohammed Fazil"
  },
  description: "Archived portfolio of Software Quality Analyst Mohammed Fazil. Expert in test automation with Playwright, Selenium, and C#. Building quality into software through comprehensive testing strategies.",
  keywords: ["Mohammed Fazil", "Software QA", "Test Automation", "Playwright", "Selenium", "Quality Analyst", "Infosys"],
  authors: [{ name: "Mohammed Fazil", url: "https://v1.mfazil.com" }],
  creator: "Mohammed Fazil",
  publisher: "Mohammed Fazil",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://v1.mfazil.com",
    title: "Mohammed Fazil - Software Quality Analyst",
    description: "Archived portfolio of Software Quality Analyst Mohammed Fazil. Expert in test automation with Playwright, Selenium, and C#.",
    siteName: "Mohammed Fazil Portfolio",
    images: [
      {
        url: "/Fazil.jpeg",
        width: 1200,
        height: 630,
        alt: "Mohammed Fazil - Software Quality Analyst",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammed Fazil - Software Quality Analyst",
    description: "Archived portfolio of Software Quality Analyst Mohammed Fazil. Expert in test automation with Playwright, Selenium, and C#.",
    images: ["/Fazil.jpeg"],
  },
};


const RootLayout = ({ children }) => (
  <html lang="en" className="h-full">
    <head>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    </head>
    <body className={`${inter.className} ${inter.variable} h-full min-h-screen bg-gradient-to-b from-[#0a1833] to-[#142042] text-[#bfcbe6]`}>
      <Particles quantity={80} />
      <MainLayout>{children}</MainLayout>
    </body>
  </html>
);

export default RootLayout;
