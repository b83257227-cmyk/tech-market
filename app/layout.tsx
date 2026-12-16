import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Tech Market Egypt | إكسسواراتك التقنية",
  description: "متجر إلكترونيات وإكسسوارات في مصر: سماعات، كابلات، جرابات، وباور بانك.",
  manifest: "/manifest.webmanifest",
  applicationName: "Tech Market"
};
export const viewport: Viewport = { themeColor: "#07111f", width: "device-width", initialScale: 1 };
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}