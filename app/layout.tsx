import type { Metadata } from "next";
import "./globals.css";
import "./hero.css";
import "./demos.css";

export const metadata: Metadata = {
  title: "Saurav Singh Rana | IT Manager & Freelancer",
  description:
    "Meet Saurav Singh Rana, an IT Manager and freelancer with 8 years of experience across web, app and desktop development.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
