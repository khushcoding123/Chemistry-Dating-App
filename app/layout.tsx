import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./app.css";
import "./romance.css";
import { AppShell } from "@/components/AppShell";
const serif = localFont({src: [
  {path: "./fonts/instrument-serif.woff2", weight: "400", style: "normal"},
  {path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic"},
], variable: "--romance-serif"});
const sans = localFont({src: "./fonts/inter.woff2", weight: "400 700", variable: "--romance-sans"});
export const metadata: Metadata = {
  title: { default: "Chemistry Match · Swipe elements, find perfect bonds", template: "%s · Chemistry Match" },
  description: "A dating game for elements. Pick an element, swipe on others, and find the pairs that really bond.",
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fff6f3",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable}`}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
