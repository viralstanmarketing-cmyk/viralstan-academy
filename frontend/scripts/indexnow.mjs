// Submit every sitemap URL to IndexNow (Bing, Yandex, Seznam, Naver...).
// Usage: INDEXNOW_KEY=xxxx NEXT_PUBLIC_SITE_URL=https://yourdomain.com npm run indexnow
const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://viralstanacademy.com").replace(/\/+$/, "");
const key = process.env.INDEXNOW_KEY;
if (!key) {
  console.error("Set INDEXNOW_KEY first.");
  process.exit(1);
}

const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) {
  console.error("No URLs found in sitemap.");
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(site).host,
    key,
    keyLocation: `${site}/indexnow-key.txt`,
    urlList,
  }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs -> HTTP ${res.status}`);
