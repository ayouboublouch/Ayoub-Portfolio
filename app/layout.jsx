import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AIChatbot from "@/components/AIChatbot";
import Pagetransition from "@/components/Pagetransition";
import StairTransition from "@/components/StairTransition";
import { PortfolioProvider } from "@/contexts/PortfolioContext";
import Analytics from "@/components/Analytics";
import PropTypes from 'prop-types';

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-jetbrainsMono",
});

export const metadata = {
  title: "Ayoub Oublouch - Full Stack Web Developer",
  description: "Professional portfolio of Ayoub Oublouch, a passionate web developer specializing in React, Next.js, WordPress, and Shopify development. View my projects, skills, and get in touch.",
  keywords: "web developer, react developer, next.js, wordpress, shopify, full stack developer, portfolio, javascript, typescript",
  authors: [{ name: "Ayoub Oublouch" }],
  creator: "Ayoub Oublouch",
  publisher: "Ayoub Oublouch",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ayoub-portfolio.vercel.app",
    title: "Ayoub Oublouch - Full Stack Web Developer",
    description: "Professional portfolio showcasing web development projects and skills",
    siteName: "Ayoub Oublouch Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayoub Oublouch - Full Stack Web Developer",
    description: "Professional portfolio showcasing web development projects and skills",
    creator: "@ayoub_dev",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#6366f1",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jetBrainsMono.variable}>
      <body>
        <PortfolioProvider>
          <Analytics />
          <Header />
          <StairTransition />
          <Pagetransition>{children}</Pagetransition>
          <Footer />
          <AIChatbot />
        </PortfolioProvider>
      </body>
    </html>
  );
}

RootLayout.propTypes = {
  children: PropTypes.node.isRequired
};