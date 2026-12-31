import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://portofolio-next-aydin.vercel.app"),
  title: {
    default: "Aydin Akmal Daffa | Portofolio",
    template: "%s | Aydin Akmal Daffa",
  },
  description:
    "Portofolio Aydin Akmal Daffa, siswa SMK calon Junior Web Developer di Kelas Industri UBIG.",
  openGraph: {
    title: "Andi Pratama | Portofolio",
    description: "Portofolio Andi Pratama, siswa SMK calon Junior Web Developer di Kelas Industri UBIG.",
    url: "/",
    siteName: "Portofolio Andi Pratama",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-latar dark:bg-slate-900 text-gray-800 dark:text-gray-300">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}