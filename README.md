Setup
1. copy .env.example to .env and fill values
2. npm install
3. create table using db/init.sql in Supabase SQL editor
4. npm run dev

Endpoints
POST /api/websites/analyze
GET /api/websites
GET /api/websites/:id
PUT /api/websites/:id
DELETE /api/websites/:id

Environment
PORT SUPABASE_URL SUPABASE_KEY OPENAI_API_KEY

Notes
Use service role key for server operations. Use anon key for client-safe usage.
