import Script from "next/script";
import "@/styles/pagescss/webSite.css";

export const metadata = {
  title: "Thavertech is one of the Best ERP Companies in Delhi NCR",
  description:
    "ThaverTech offers reliable ERP solutions to improve performance and drive growth. Discover smoother operations now!",
  keywords: [
    "erp companies in delhi ncr",
    "erp software companies in delhi ncr",
  ],
  alternates: {
    canonical: "https://www.thavertech.com/erp-company-in-delhi-ncr.html",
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
          name: "ERP",
          description:
            "Thaver Tech provides enterprise resource planning (ERP) solutions to streamline business processes, improve efficiency, and ensure data security.",
          provider: {
            "@type": "Organization",
            name: "Thaver Tech",
            url: "https://www.thavertech.com/",
            logo: "https://www.thavertech.com/img/logo.jpg",
          },
          serviceType: "ERP",
          areaServed: {
            "@type": "Country",
            name: "India",
          },
          url: "https://www.thavertech.com/erp-company-in-delhi-ncr.html",
        })}
      </Script>

      {children}
    </>
  );
}
