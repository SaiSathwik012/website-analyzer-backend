import axios from 'axios'
import * as cheerio from 'cheerio';

export async function scrape(url) {
  const res = await axios.get(url, { timeout: 15000, headers: { 'User-Agent': 'Mozilla/5.0' } })
  const html = res.data
  const $ = cheerio.load(html)
  const metaDesc = $('meta[name="description"]').attr('content') || $('meta[property="og:description"]').attr('content') || ''
  const title = $('title').text() || $('meta[property="og:site_name"]').attr('content') || ''
  let text = ''
  $('p').each((i, el) => { text += $(el).text().trim() + ' ' })
  if (!metaDesc && text) {
    const snippet = text.split('.').slice(0,3).join('.').trim()
    return { 
      brand: title || null, 
      description: snippet || null 
    }
  }
  return { 
    brand: title || null, 
    description: metaDesc || null 
  }
}
