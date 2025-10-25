export const metadata = {
  metadataBase: new URL("https://agentic-fd14933b.vercel.app"),
  title: {
    default: "Upskill Foundarly — Results-driven tech, interpersonal, and entrepreneurship training",
    template: "%s · Upskill Foundarly"
  },
  description:
    "Upskill Foundarly helps ambitious professionals build technical, interpersonal, and entrepreneurship skills with outcome-focused programs and real-world projects.",
  openGraph: {
    type: "website",
    url: "https://agentic-fd14933b.vercel.app",
    title: "Upskill Foundarly — Results-driven upskilling",
    description:
      "Outcome-focused programs across technical, interpersonal, and entrepreneurship tracks.",
    images: [
      { url: "/og.svg", width: 1200, height: 630, alt: "Upskill Foundarly" }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Upskill Foundarly — Results-driven upskilling",
    description:
      "Outcome-focused programs across technical, interpersonal, and entrepreneurship tracks.",
    images: ["/og.svg"],
  },
  icons: {
    icon: "/favicon.svg"
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    themeColor: "#0B5FFF"
  }
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
