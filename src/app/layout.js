import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  display: "swap",
});

export const metadata = {
  title: "Super App | All-in-One Entertainment & Productivity Hub",
  description:
    "Super App combines entertainment, weather, news, notes, and productivity tools in one beautiful dashboard. Discover movies, stay informed, and organize your day.",
  keywords: [
    "super app",
    "dashboard",
    "movies",
    "entertainment",
    "weather",
    "news",
    "productivity",
  ],
  authors: [{ name: "Super App Team" }],
  openGraph: {
    title: "Super App | All-in-One Entertainment & Productivity Hub",
    description:
      "Discover movies, stay informed, and organize your day with Super App.",
    type: "website",
    locale: "en_US",
    siteName: "Super App",
  },
  twitter: {
    card: "summary_large_image",
    title: "Super App",
    description:
      "All-in-One Entertainment & Productivity Hub",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${roboto.variable} h-full`}>
      <body className="min-h-full bg-[#1E1E2E] text-white font-[family-name:var(--font-roboto)] antialiased">
        {children}
      </body>
    </html>
  );
}
