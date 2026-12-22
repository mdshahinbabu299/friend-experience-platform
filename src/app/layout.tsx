import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Little Page for You",
  description: "A thoughtful, personal page made to celebrate friendship and the good things ahead.",
  applicationName: "Friend Experience",
  openGraph: { title: "A Little Page for You", description: "A little reminder that you matter.", type: "website" }
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f7f4ed" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
