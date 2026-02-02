import Script from "next/script";
import "@/styles/pagescss/webSite.css";
import "@/styles/pagescss/service/style.css";
import "@/styles/pagescss/home/style.css";
    

export const metadata = {
  title: "Managed IT Services for Business | ThaverTech",
  description:
    "Get reliable managed IT services with ThaverTech. Secure, monitor, and grow your business with expert IT support and tailored solutions.",
  keywords: ["managed it services", "it managed service provider"],
  alternates: {
    canonical: "https://www.thavertech.com/managed-IT-services.html",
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

      {children}
    </>
  );
}
