import { ORIGIN } from "@/lib/base";
import type { Metadata } from "next";
import { Familjen_Grotesk, Courier_Prime } from "next/font/google";
import { SiteNav } from "@/components/SiteNav";
import "./globals.css";

const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-familjen",
  display: "swap",
});

const courier = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-courier",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Burhan U Din Peerzada",
  description:
    "USF senior looking for data, business and operations analyst roles. SQL, Python, R and Tableau. Available June 2027.",
  metadataBase: new URL(ORIGIN),
  openGraph: {
    title: "Burhan U Din Peerzada",
    description:
      "USF senior looking for data, business and operations analyst roles. SQL, Python, R and Tableau. Available June 2027.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${familjen.variable} ${courier.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SiteNav />
        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}
