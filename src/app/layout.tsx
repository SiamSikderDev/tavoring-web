import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TavoRing — Every file action, right under your cursor.",
  description:
    "Hold Ctrl + Alt on any file or Alt + Right-Click any web video. Seven local radial rings for images, video, audio, PDFs, files, quick tools, and 4K web downloads.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-[#FAFAFA] font-sans text-[#111113] antialiased selection:bg-[#D7FF66] selection:text-[#111113]">
        {children}
      </body>
    </html>
  );
}
