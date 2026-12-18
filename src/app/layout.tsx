import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Script from "next/script";
import "./globals.css";

// Record traffic on the public project domains, not local or preview URLs.
const analyticsBootstrap = `
(() => {
  const hosts = [
    "nycmovietheaters.vercel.app",
    "nyc-movie-theaters.vercel.app",
    "nycmovietheaters.inspacesstudio.com",
  ];
  if (!hosts.includes(window.location.hostname)) return;

  const id = "G-P7CB07Z0K7";
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag("js", new Date());
  gtag("config", id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: window.location.origin + window.location.pathname,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.appendChild(script);
})();
`;

const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-grotesk",
});

export const metadata: Metadata = {
  title: "Thank You for Coming to the Movies",
  description:
    "An editorial map of New York City's movie theaters, from the first public film screening in 1896 to today.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`h-full ${archivo.variable}`}>
      <body className="h-full">
        {children}
        <Script id="nyc-movie-theaters-analytics" strategy="afterInteractive">
          {analyticsBootstrap}
        </Script>
      </body>
    </html>
  );
}
