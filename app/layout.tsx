import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "./globals.css";
import "./v4.css";
import { Shell } from "@/components/Shell";
const instrumentSerif = localFont({
  src: [
    { path: "./fonts/instrument-serif.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--start-serif",
  preload: false,
});
const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "400 700",
  variable: "--start-sans",
  preload: false,
});
export const metadata: Metadata = {
  title: {
    default: "Chemistry Match · Chemical Bonding",
    template: "%s · Chemistry Match",
  },
  description:
    "An illustrated, interactive honors chemistry field guide to bonds, polarity and compound names.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${instrumentSerif.variable} ${inter.variable}`}>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
