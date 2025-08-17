import supabase from '../db/supabaseClient.js'
import { scrape } from '../services/scraper.js'
import { enhanceText } from '../utils/ai.js'
export async function analyze(req, res, next) {
  try {
    const { url } = req.body
    const scraped = await scrape(url)
    const enhanced = await enhanceText(scraped.description || '')
    const payload = { url, brand: scraped.brand, description: scraped.description, enhanced_description: enhanced }
    const { data, error } = await supabase.from('websites').insert(payload).select().single()
    if (error) throw Object.assign(new Error(error.message), { status: 502 })
    res.status(201).json(data)
  } catch (err) {
    console.error("message")
    next(err)
  }
}
export async function list(req, res, next) {
  try {
    const { data, error } = await supabase.from('websites').select('*').order('created_at', { ascending: false })
    if (error) throw Object.assign(new Error(error.message), { status: 502 })
    res.json(data)
  } catch (err) { next(err) }
}
export async function getOne(req, res, next) {
  try {
    const { id } = req.params
    const { data, error } = await supabase.from('websites').select('*').eq('id', id).single()
    if (error) return res.status(404).json({ error: 'not_found' })
    res.json(data)
  } catch (err) { next(err) }
}
export async function updateOne(req, res, next) {
  try {
    const { id } = req.params
    const { data, error } = await supabase.from('websites').update(req.body).eq('id', id).select().single()
    if (error) return res.status(400).json({ error: error.message })
    res.json(data)
  } catch (err) { next(err) }
}
export async function deleteOne(req, res, next) {
  try {
    const { id } = req.params
    const { data, error } = await supabase.from('websites').delete().eq('id', id).select().single()
    if (error) return res.status(400).json({ error: error.message })
    res.json({ success: true })
  } catch (err) { next(err) }
}
