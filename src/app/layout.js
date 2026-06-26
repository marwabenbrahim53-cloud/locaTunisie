import "./globals.css";
import Header from "../components/Header";
import Navbar from "@/components/Navbar";
import Footer from "../components/Footer";

import { Itim, Montserrat } from "next/font/google";


const itim = Itim({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-itim",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata = {
  title: "LocaTunisie",
  description:
    "Louez facilement des logements partout en Tunisie, à petits prix et en toute confiance",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body
        className={`${itim.variable} ${montserrat.variable}`}
      >
        <Header />
        <Navbar />

        <main className="container mx-auto p-6 min-h-screen">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}