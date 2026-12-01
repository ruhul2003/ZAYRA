import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export const metadata = {
  title: "ZAYRA | Contemporary Apparel & Atelier Essentials",
  description:
    "Architectural silhouettes crafted from Italian wool, Japanese cotton twill, and mulberry silk. Contemporary luxury fashion by ZAYRA.",
  openGraph: {
    title: "ZAYRA | Contemporary Apparel & Atelier Essentials",
    description:
      "Architectural silhouettes crafted from Italian wool, Japanese cotton twill, and mulberry silk.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-alabaster text-obsidian antialiased">
        <StoreProvider>
          <Navbar />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
          <BackToTop />
        </StoreProvider>
      </body>
    </html>
  );
}
