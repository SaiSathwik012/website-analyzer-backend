import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'
import websitesRouter from './routes/websites.js'
import { errorHandler } from './middleware/errorHandler.js'
import { PORT, RATE_LIMIT_POINTS, RATE_LIMIT_DURATION } from './config.js'
import { RateLimiterMemory } from 'rate-limiter-flexible'
const app = express()
const rateLimiter = new RateLimiterMemory({ points: RATE_LIMIT_POINTS, duration: RATE_LIMIT_DURATION })
app.use(helmet())
app.use(morgan('combined'))
app.use(express.json())
app.use('/api/websites', websitesRouter)
app.use(errorHandler)
app.listen(PORT)
