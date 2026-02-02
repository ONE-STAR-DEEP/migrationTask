import Script from "next/script";

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Google Tag Manager */}
      <Script id="gtm-script" strategy="afterInteractive">
        {`
          (function(w,d,s,l,i){w[l]=w[l]||[];
          w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
          var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
          j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;
          f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-N4LRDPSF');
        `}
      </Script>

      {/* Google Analytics */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-SX3V12J6HP"
        strategy="afterInteractive"
      />
      <Script id="ga-script" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-SX3V12J6HP');
        `}
      </Script>

      {/* Structured Data – About / Organization */}
      <Script type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Thaver Tech",
          url: "https://www.thavertech.com/about.html",
          foundingDate: "2011",
          founders: [
            {
              "@type": "Person",
              name: "Pankaj Kumar Thakur",
              jobTitle: "Marketing Head",
              description:
                "Natural marketer with an eye for opportunities.",
            },
            {
              "@type": "Person",
              name: "Sumeet Varma",
              jobTitle: "Technical Head",
              description:
                "Technical wizard passionate about solving problems through technology.",
            },
          ],
          description:
            "A digital experiences agency founded by two college friends, Pankaj and Sumeet, providing exceptional design, digital, and development services to empower businesses in a fast-evolving world.",
          memberOf: {
            "@type": "Organization",
            name: "Digital experiences agency",
          },
          values: [
            "Client Satisfaction",
            "Empower Growth",
            "Lead Digitally",
          ],
          mission:
            "To provide outstanding, customer-focused services by combining strategy, technology, and creativity, building enduring relationships by surpassing customer expectations with creativity and excellence.",
          vision:
            "To become a world leader in offering cutting-edge design, digital, and development solutions that enable companies to turn concepts into reality and experience long-term success in the digital age.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "A-1524, Sector 43, Faridabad",
            addressRegion: "Haryana, Delhi NCR",
            postalCode: "121010",
            addressCountry: "IN",
          },
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer support",
            telephone: "+91-9289816699",
            email: "mailus@thavertech.com",
            areaServed: "IN",
          },
          sameAs: ["https://twitter.com/thavertech"],
        })}
      </Script>

      {/* Page-specific styles */}
      <style>{`
        .about-content p {
          margin-bottom: 12px;
          line-height: 25px;
        }

        .mission p {
          margin-bottom: 12px;
          line-height: 28px;
        }

        .about-content {
          margin-bottom: 100px;
        }
      `}</style>

      {children}
    </>
  );
}
