"use client";

import Script from "next/script";
import { CONTACT_INFO } from "@/lib/site-data";

export function TawkToWidget() {
  const safeIdPattern = /^[a-zA-Z0-9_-]+$/;
  const propertyId = CONTACT_INFO.tawkPropertyId;
  const widgetId = CONTACT_INFO.tawkWidgetId;

  if (!safeIdPattern.test(propertyId) || !safeIdPattern.test(widgetId)) {
    return null;
  }

  const src = `https://embed.tawk.to/${propertyId}/${widgetId}`;

  return (
    <Script
      id="tawk-to-widget"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          var Tawk_API = Tawk_API || {};
          Tawk_API.customStyle = {
            visibility: {
              desktop: {
                position: 'br',
                xOffset: 24,
                yOffset: 24
              },
              mobile: {
                position: 'br',
                xOffset: 16,
                yOffset: 16
              }
            }
          };
          var Tawk_LoadStart = new Date();
          (function(){
            var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
            s1.async=true;
            s1.src='${src}';
            s1.charset='UTF-8';
            s0.parentNode.insertBefore(s1,s0);
          })();
        `,
      }}
    />
  );
}
