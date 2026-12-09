// scripts/indexnow.mjs
// Submits every URL from the live sitemap to IndexNow (Bing and other engines).
// Usage: npm run indexnow  (run after the deploy has finished)
const HOST = 'fludex.dev'
const KEY = '9d91cb282631043a08815ba3027adfef' // public; served at /<KEY>.txt
const SITEMAP = `https://${HOST}/sitemap.xml`

const xml = await (await fetch(SITEMAP)).text()
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1])
  .filter((u) => !u.endsWith('/404.html'))

const keyCheck = await fetch(`https://${HOST}/${KEY}.txt`)
if (!keyCheck.ok) {
  console.error(`Key file not reachable (${keyCheck.status}). Deploy first.`)
  process.exit(1)
}

const res = await fetch('https://api.indexnow.org/IndexNow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  }),
})

console.log(`Submitted ${urlList.length} URLs: HTTP ${res.status}`)
process.exit(res.status === 200 || res.status === 202 ? 0 : 1)
