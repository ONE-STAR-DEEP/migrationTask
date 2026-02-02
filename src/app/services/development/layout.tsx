import Script from "next/script";
import "@/styles/pagescss/webSite.css";
import "@/styles/pagescss/service/style.css";
import "@/styles/pagescss/home/style.css";
import "@/styles/pagescss/design.css";

export const metadata = {
  title: "Best Website Development Company in Delhi NCR",
  description:
    "Thaver Tech is the best web development company in Delhi NCR, crafting dynamic, secure, and user-friendly websites to drive business growth.",
  keywords: [
    "web development services in delhi ncr",
    "best website development company in delhi ncr",
  ],
  alternates: {
    canonical:
      "https://www.thavertech.com/best-website-development-company-in-delhi-ncr.html",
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
        id="schema"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Development Services",
          description:
            "Thaver Tech provides high-performance web development services, including front-end and back-end development for scalable websites.",
          provider: {
            "@type": "Organization",
            name: "Thaver Tech",
            url: "https://www.thavertech.com/",
            logo: "https://www.thavertech.com/img/logo.jpg",
          },
          serviceType: "Web Development",
          areaServed: {
            "@type": "Country",
            name: "India",
          },
          url: "https://www.thavertech.com/best-website-development-company-in-delhi-ncr.html",
        })}
      </Script>


      {children}
    </>
  );
}
