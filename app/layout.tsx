import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "@/components/motion/SmoothScrollProvider";
import PageLoader from "@/components/motion/PageLoader";
import CustomCursor from "@/components/motion/CustomCursor";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";

export const metadata: Metadata = {
  metadataBase: new URL("https://tauseef-portfolio.vercel.app"),
  title: "Tauseef Ur Rehman | Medical Billing & AR Specialist",
  description:
    "Portfolio of Tauseef Ur Rehman, a Medical Billing and AR Specialist experienced in claims processing, AR follow-up, denial management, payment posting, eligibility verification, revenue-cycle operations, and healthcare technology projects.",
  openGraph: {
    title: "Tauseef Ur Rehman | Medical Billing & AR Specialist",
    description:
      "Medical Billing and AR Specialist — claims processing, AR follow-up, denial management, revenue-cycle operations, and healthcare technology projects.",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tauseef Ur Rehman | Medical Billing & AR Specialist",
    description:
      "Medical Billing and AR Specialist — revenue cycle operations and healthcare technology portfolio.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Tauseef Ur Rehman",
              jobTitle: "Medical Billing & AR Specialist",
              email: "maliktauseefofficial@gmail.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Lane no 7, Harley Street",
                addressLocality: "Rawalpindi",
              },
            }),
          }}
        />
        <div className="atmosphere" aria-hidden="true">
          <div className="atmosphere-grid" />
          <div className="atmosphere-grain" />
        </div>
        <PageLoader />
        <CustomCursor />
        <ScrollProgress />
        <SmoothScrollProvider>
          <Navigation />
          <main className="relative z-10">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
