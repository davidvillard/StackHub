import Layout from "@/components/layout";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";
import "@/styles/globals.css";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export default function MyApp({ Component, pageProps }) {
  return (
    // Font variables must live on an ancestor of everything that uses font-sans/font-mono.
    <div className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
      <Analytics />
      <Script
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5262569292350142"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-JVJYLBBCEH" strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-JVJYLBBCEH');`}
      </Script>
    </div>
  );
}
