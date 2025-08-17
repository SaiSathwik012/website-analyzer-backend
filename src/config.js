import dotenv from 'dotenv'
dotenv.config()
export const PORT = process.env.PORT || 3000
export const SUPABASE_URL = process.env.SUPABASE_URL
export const SUPABASE_KEY = process.env.SUPABASE_KEY
export const OPENAI_API_KEY = process.env.OPENAI_API_KEY
export const RATE_LIMIT_POINTS = parseInt(process.env.RATE_LIMIT_POINTS || '10')
export const RATE_LIMIT_DURATION = parseInt(process.env.RATE_LIMIT_DURATION || '60')
