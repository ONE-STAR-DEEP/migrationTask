import Script from "next/script";
import "@/styles/pagescss/webSite.css";

export const metadata = {
  title: "Custom Mobile App Development Company in Delhi NCR",
  description:
    "Discover top-notch and innovative mobile app development services at ThaverTech. Get custom solutions for your business with our expert app developers.",
  keywords: [
    "mobile app development company in delhi ncr",
    "android app development company in delhi ncr",
  ],
  alternates: {
    canonical:
      "https://www.thavertech.com/mobile-app-development-company-in-delhi-ncr.html",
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
          name: "Mobile App Development",
          description:
            "Thaver Tech specializes in mobile application development for Android and iOS, creating user-friendly, scalable, and secure mobile apps.",
          provider: {
            "@type": "Organization",
            name: "Thaver Tech",
            url: "https://www.thavertech.com/",
            logo: "/img/logo.jpg",
          },
          serviceType: "Mobile App Development",
          areaServed: {
            "@type": "Country",
            name: "India",
          },
          url: "https://www.thavertech.com/mobile-app-development-company-in-delhi-ncr.html",
        })}
      </Script>

      {children}
    </>
  );
}
