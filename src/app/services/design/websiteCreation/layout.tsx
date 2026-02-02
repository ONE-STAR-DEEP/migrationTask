import Script from "next/script";
import "@/styles/pagescss/webSite.css";

export const metadata = {
  title: "Best Website Designing Company in Delhi NCR | Thaver Tech",
  description:
    "Discover customized website design services with ThaverTech. Transform your online presence with creative, responsive, and user-friendly web solutions.",
  keywords: [
    "website designing company in delhi ncr",
    "website designer in delhi ncr",
  ],
  alternates: {
    canonical:
      "https://www.thavertech.com/website-designing-company-in-delhi-ncr.html",
  },
};

export default function WebsiteDesigningLayout({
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

        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N4LRDPSF"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* JSON-LD */}
        <Script
          id="schema"
          type="application/ld+json"
          strategy="afterInteractive"
        >
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Website Creation Service",
            description:
              "Thaver Tech specializes in website creation, offering custom-built websites tailored to business needs.",
            provider: {
              "@type": "Organization",
              name: "Thaver Tech",
              url: "https://www.thavertech.com/",
              logo: "https://www.thavertech.com/img/logo.jpg",
            },
            areaServed: {
              "@type": "Country",
              name: "India",
            },
          })}
        </Script>

        {/* Page content */}
        {children}
    </>
  );
}
