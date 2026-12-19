import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { CosmicCanvas } from "@/components/visuals/CosmicCanvas";
import { ColdOpenIntro } from "@/components/ui/ColdOpenIntro";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saranya R S | Aspiring Java Software Engineer",
  description:
    "Portfolio of Saranya R S — Aspiring Java Software Engineer in Computer Science and Engineering at J.J. College of Engineering and Technology.",
  keywords: [
    "Saranya R S",
    "Aspiring Java Software Engineer",
    "Computer Science and Engineering",
    "J.J. College of Engineering and Technology",
    "Java",
    "Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable} dark`}>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <ColdOpenIntro />
          <CosmicCanvas />
          <div className="relative z-10">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
