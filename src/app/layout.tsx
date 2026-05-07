import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ToastProvider";
import GlobalBackHomeButton from "@/components/GlobalBackHomeButton";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clearsole — Jasa Cuci Sepatu Profesional | #PastiTerawat",
  description: "Clearsole — layanan cuci & perawatan sepatu profesional di Palangka Raya. Tanpa detergent, antar-jemput praktis, garansi hasil. #PastiTerawat",
  manifest: "/manifest.json",
  icons: {
    apple: "/logo-clearsole.png",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Clearsole",
    title: "Clearsole — Jasa Cuci Sepatu Profesional",
    description: "Layanan cuci & perawatan sepatu profesional di Palangka Raya. #PastiTerawat",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${poppins.variable} ${mono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ToastProvider />
        <GlobalBackHomeButton />
        {children}
      </body>
    </html>
  );
}
