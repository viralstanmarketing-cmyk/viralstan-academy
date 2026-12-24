import Script from "next/script";

/**
 * Google Analytics 4 (env-gated: NEXT_PUBLIC_GA_ID) plus AI-referral tagging.
 * Visits arriving from AI assistants fire an `ai_referral` event so AI search
 * traffic can be reported separately in GA4.
 */
export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  if (!gaId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${gaId}', { anonymize_ip: true });
(function () {
  var AI = ['chatgpt.com','chat.openai.com','perplexity.ai','gemini.google.com','copilot.microsoft.com','claude.ai','you.com','phind.com','meta.ai'];
  try {
    var ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\\./, '') : '';
    var src = new URLSearchParams(location.search).get('utm_source') || '';
    var hit = AI.find(function (d) { return ref === d || ref.endsWith('.' + d) || src.indexOf(d.split('.')[0]) === 0; });
    if (hit) gtag('event', 'ai_referral', { ai_source: hit, page_path: location.pathname });
  } catch (e) {}
})();
        `}
      </Script>
    </>
  );
}
