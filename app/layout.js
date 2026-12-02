import { Playfair_Display, Great_Vibes } from "next/font/google";
import "./globals.css";

const serif = Playfair_Display({ subsets: ["latin"], variable: "--serif" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--script" });

export const metadata = {
  title: "Nikkah Invitation",
  description: "You are warmly invited to our Nikkah",
};
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#06241c" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${script.variable}`}>{children}</body>
    </html>
  );
}
