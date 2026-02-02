import Script from "next/script";

export default function TeamLayout({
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

      {/* Structured Data – Team */}
      <Script type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Thaver Tech",
          url: "https://www.thavertech.com",
          logo: "https://www.thavertech.com/img/logo.jpg",
          member: [
            {
              "@type": "Person",
              name: "Sumeet Verma",
              jobTitle: "Technical Head",
              description:
                "Co-Founder and Technical Head at Thaver Tech, expert in software development, backend architecture, and team leadership.",
            },
            {
              "@type": "Person",
              name: "Pankaj Thakur",
              jobTitle: "Marketing Head",
              description:
                "Co-Founder and Marketing Head at Thaver Tech, skilled in client relations, sales strategy, and brand positioning.",
            },
            {
              "@type": "Person",
              name: "Nidhi Verma",
              jobTitle: "Digital Head",
              description:
                "Digital Head at Thaver Tech, specializing in content marketing, SEO, and online branding.",
            },
            {
              "@type": "Person",
              name: "Prarthana",
              jobTitle: "HR Head",
              description:
                "HR Head at Thaver Tech, passionate about building strong company culture and effective team management.",
            },
            {
              "@type": "Person",
              name: "Gurraman Singh",
              jobTitle: "Team Head",
              description:
                "Team Head responsible for managing design and development projects with precision and dedication.",
            },
            {
              "@type": "Person",
              name: "Salman Khan",
              jobTitle: "Senior Digital Marketer",
              description:
                "Senior Digital Marketer with a strong focus on performance marketing, analytics, and campaign optimization.",
            },
            {
              "@type": "Person",
              name: "Abhishek Sharma",
              jobTitle: "Senior SEO Specialist",
              description:
                "Senior SEO Specialist with a deep understanding of search engine algorithms and on-page/off-page optimization.",
            },
            {
              "@type": "Person",
              name: "Monika",
              jobTitle: "Designing Head",
              description:
                "Designing Head known for her creativity and leadership in UI/UX design, graphics, and branding visuals.",
            },
            {
              "@type": "Person",
              name: "Sumit",
              jobTitle: "SEO Executive",
              description:
                "SEO Executive with expertise in keyword research, website audits, and performance tracking.",
            },
          ],
        })}
      </Script>

      {children}
    </>
  );
}
