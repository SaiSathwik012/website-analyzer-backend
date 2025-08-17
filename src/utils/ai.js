import OpenAI from 'openai'
import { OPENAI_API_KEY } from '../config.js'
const client = new OpenAI({ apiKey: OPENAI_API_KEY })
export async function enhanceText(text) {
  if (!OPENAI_API_KEY) return text
  const prompt = `Refine the following website description to be concise and professional:\n\n${text}`
  const resp = await client.chat.completions.create({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }], max_tokens: 2000 })
  const out = resp.choices?.[0]?.message?.content || text
  return out
}
