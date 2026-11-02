import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata = {
  metadataBase: new URL("https://champhadh.com"),
  title: "Hady Wehbe | Software Engineer",
  description:
    "Hady Wehbe is a full stack software engineer who shipped an AI study app to the App Store and runs a production ecommerce platform. Honours B.Sc. Computer Science, Wilfrid Laurier University (Jun. 2026). Open to new roles.",
  openGraph: {
    title: "Hady Wehbe | Software Engineer",
    description:
      "Full stack engineer. Shipped CramyAI to the App Store (50+ active users) and runs PreMoss, a production ecommerce platform.",
    url: "https://champhadh.com",
    siteName: "Hady Wehbe",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Hady Wehbe | Software Engineer",
    description:
      "Full stack engineer. Shipped CramyAI to the App Store and runs PreMoss, a production ecommerce platform.",
  },
};

export const viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" style={{ backgroundColor: "#000", colorScheme: "dark" }}>
      <body
        className={`${inter.variable} ${jetbrains.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
