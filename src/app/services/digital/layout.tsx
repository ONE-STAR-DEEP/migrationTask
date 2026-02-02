import Script from "next/script";
import "@/styles/pagescss/webSite.css"; 
import "@/styles/pagescss/service/style.css";
import "@/styles/pagescss/home/style.css";

export const metadata = {
  title: "Digital Marketing Agency in Delhi NCR | Thaver Tech",
  description:
    "Thaver Tech, best digital marketing agency in Delhi NCR, offers expert SEO, SMO, PPC, and ORM services to boost your brand's online presence and growth.",
  keywords: [
    "digital marketing agency in delhi ncr",
    "best digital marketing agency in delhi ncr",
    "digital marketing company in delhi ncr",
  ],
  alternates: {
    canonical:
      "https://www.thavertech.com/digital-marketing-agency-in-delhi-ncr.html",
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
          name: "Digital Services",
          description:
            "Thaver Tech offers expert digital marketing services, including SEO, PPC, SMO, and ORM, to enhance online visibility and drive business growth.",
          provider: {
            "@type": "Organization",
            name: "Thaver Tech",
            url: "https://www.thavertech.com/",
            logo: "https://www.thavertech.com/img/logo.jpg",
          },
          serviceType: "Digital Marketing",
          areaServed: {
            "@type": "Country",
            name: "India",
          },
          url: "https://www.thavertech.com/digital-marketing-agency-in-delhi-ncr.html",
        })}
      </Script>

      {children}
    </>
  );
}
