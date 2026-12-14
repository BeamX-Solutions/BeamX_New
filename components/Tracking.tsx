import Script from "next/script";

// Marketing and analytics tags, carried over from the old site.
// They load only in Netlify's production build (CONTEXT=production), so local
// dev and deploy previews never pollute the numbers. Set ENABLE_TRACKING=1 to
// force them on elsewhere.
export const TRACKING_ON = process.env.CONTEXT === "production" || process.env.ENABLE_TRACKING === "1";

const GTM_ID = "GTM-NXRQ6HVG";
const META_PIXEL_ID = "1915860385931510";
const MAILCHIMP_SRC = "https://chimpstatic.com/mcjs-connected/js/users/60f5015171eacb67d9814bd1b/d96a6a484fa40980657a737f6.js";
const ZOHO_WIDGET = "siq8d7c7317061f6a4883cad69686445ebdcb5ec97ac2dcc2618b254b00b6b4c90a";

/** Scripts, placed in the layout's <body>. */
export function Tracking() {
  if (!TRACKING_ON) return null;
  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
      </Script>
      <Script id="mcjs" src={MAILCHIMP_SRC} strategy="lazyOnload" />
      <Script id="zsiqchat" strategy="lazyOnload">
        {`var $zoho=$zoho||{};$zoho.salesiq=$zoho.salesiq||{widgetcode:"${ZOHO_WIDGET}",values:{},ready:function(){}};var d=document;var s=d.createElement("script");s.type="text/javascript";s.id="zsiqscript";s.defer=true;s.src="https://salesiq.zoho.com/widget";var t=d.getElementsByTagName("script")[0];t.parentNode.insertBefore(s,t);`}
      </Script>
      <noscript>
        <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
      </noscript>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img height="1" width="1" style={{ display: "none" }} alt="" src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`} />
      </noscript>
    </>
  );
}
