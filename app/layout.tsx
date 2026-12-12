import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "./globals.css";
import "./v4.css";
import { Shell } from "@/components/Shell";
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
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
