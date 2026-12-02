
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://logicsyard.com",
  ),
  title: {
    default: "Logics Yard | Software Engineering & Digital Solutions",
    template: "%s | Logics Yard",
  },
  description:
    "Logics Yard builds software products, web platforms, and digital solutions for ambitious businesses.",
  applicationName: "Logics Yard",
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070b14",
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
};

export default RootLayout;
