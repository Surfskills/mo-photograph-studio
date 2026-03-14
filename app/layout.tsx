import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "MO Photography Studios & Events | Nairobi",
    template: "%s | MO Photography Studios",
  },
  description:
    "Professional photography and events coverage in Nairobi. Weddings, portraits, corporate events, graduations. Located at Mwihoko 160, next to Muthaiga Gate. Call 0740754356.",
  keywords: [
    "photography nairobi",
    "wedding photographer nairobi",
    "event photographer kenya",
    "portrait photography nairobi",
    "MO Photography Studios",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:wght@300;400;500;600;700&family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
