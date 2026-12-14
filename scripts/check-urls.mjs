const urls = process.argv.slice(2)
if (urls.length === 0) {
  console.error('Usage: node scripts/check-urls.mjs <url1> [url2 ...]')
  process.exit(1)
}

let hasFailure = false
for (const url of urls) {
  try {
    const res = await fetch(url, {
      redirect: 'follow',
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; OndaConectaBot/1.0)' }
    })
    console.log(`${res.status} ${url} -> ${res.url}`)
    if (res.status !== 200) hasFailure = true
  } catch (err) {
    console.error(`ERR ${url}: ${err.message}`)
    hasFailure = true
  }
}

if (hasFailure) process.exit(1)
