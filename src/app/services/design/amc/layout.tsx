import Script from "next/script";
import "@/styles/pagescss/webSite.css";

export const metadata = {
  title: "Thavertech company offers the best Website AMC Services",
  description:
    "Trust ThaverTech to keep your website running smoothly with reliable AMC services.",
  alternates: {
    canonical:
      "https://www.thavertech.com/website-amc-company-in-delhi-ncr.html",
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

      {/* noscript GTM */}
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-N4LRDPSF"
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>

      {/* GA */}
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

      {/* Schema */}
      <Script
        type="application/ld+json"
        id="schema"
        strategy="afterInteractive"
      >
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Website AMC Service",
        })}
      </Script>

      {children}
    </>
  );
}
