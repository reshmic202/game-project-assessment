import { Orbitron, Exo_2 } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const exo2 = Exo_2({
  variable: "--font-exo2",
  subsets: ["latin"],
});

export const metadata = {
  title: "CYBERARENA | Multiplayer Battle Room",
  description: "Next-gen cyberpunk multiplayer battle dashboard.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${exo2.variable} h-full antialiased`}
    >
      <body 
        className="min-h-full flex flex-col bg-[#020204] text-white"
        suppressHydrationWarning
      >
        {children}
      </body>

    </html>
  );
}
