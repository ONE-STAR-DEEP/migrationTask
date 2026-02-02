import Script from "next/script";
import "@/styles/pagescss/webSite.css";

export const metadata = {
  title: "Best PPC Agency in Delhi NCR | Thaver Tech",
  description:
    "Maximize ROI with Thaver Tech, the top PPC agency in Delhi NCR. Get targeted traffic, higher conversions & expert ad management for your business.",
  keywords: [
    "best ppc agency in delhi ncr",
    "ppc agency in delhi ncr",
    "ppc services in delhi ncr",
  ],
  alternates: {
    canonical: "https://www.thavertech.com/ppc-agency-in-delhi-ncr.html",
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Google Tag Manager */}
      <Script id="gtm" strategy="afterInteractive">
        {`
          (function(w,d,s,l,i){w[l]=w[l]||[];
          w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
          var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
          j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
          f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-N4LRDPSF');
        `}
      </Script>

      {/* Google Analytics */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-SX3V12J6HP"
        strategy="afterInteractive"
      />
      <Script id="ga" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-SX3V12J6HP');
        `}
      </Script>

      {/* JSON-LD Schema */}
      <Script
        id="schema"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "PPC (Pay-Per-Click)",
          description:
            "Thaver Tech offers top-notch PPC services, including Google Ads and paid social campaigns, to maximize ROI and generate high-quality leads.",
          provider: {
            "@type": "Organization",
            name: "Thaver Tech",
            url: "https://www.thavertech.com/",
            logo: "https://www.thavertech.com/img/logo.jpg",
          },
          serviceType: "PPC",
          areaServed: {
            "@type": "Country",
            name: "India",
          },
          url: "https://www.thavertech.com/ppc-agency-in-delhi-ncr.html",
        })}
      </Script>

      {children}
    </>
  );
}
