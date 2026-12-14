import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "./app.css";
import { AppShell } from "@/components/AppShell";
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
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
