import type { Metadata } from "next";
// @ts-ignore: Next.js handles global CSS imports
import "./globals.css";

export const metadata: Metadata = {
  title: "AI.XPO | Explore AI Training Work",
  description: "Understand AI training work, explore project platforms, request CV support and get practical guidance.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  openGraph: {
    title: "AI.XPO | Explore AI Training Work",
    description: "Learn. Prepare. Explore opportunities.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
