import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { siteConfig } from "@/config/site";
import { getSiteUrl } from "@/lib/seo";

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${siteConfig.companyName} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.companyName}`,
  },
  description: siteConfig.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">
        <div className="relative min-h-screen overflow-x-clip">
          <div className="pointer-events-none absolute inset-x-0 top-[-180px] h-[480px] bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.20),_rgba(248,250,252,0))]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-[-260px] h-[520px] bg-[radial-gradient(circle_at_bottom,_rgba(45,212,191,0.15),_rgba(248,250,252,0))]" />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
