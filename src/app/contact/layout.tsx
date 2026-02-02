import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Digital Development & Design: Boost Your Company's Identity",
  description:
    "Thavertech: A leading digital company specializing in web design, development, eCommerce solutions, and digital marketing. Elevate your online presence with us!",
  alternates: {
    canonical: "https://www.thavertech.com/contact.html",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Structured Data */}
      <Script
        id="contact-schema"
        type="application/ld+json"
        strategy="afterInteractive"
      >
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Thaver Tech",
          url: "https://www.thavertech.com/",
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: "mailto:mailus@thavertech.com",
            telephone: "+91-9289816699",
            areaServed: "IN",
            availableLanguage: "English",
          },
          address: {
            "@type": "PostalAddress",
            streetAddress: "A-1524, Sector 43",
            addressLocality: "Faridabad",
            addressRegion: "Haryana",
            postalCode: "121010",
            addressCountry: "IN",
          },
        })}
      </Script>


      {children}
    </>
  );
}
