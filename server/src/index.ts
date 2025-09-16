import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import 'dotenv/config'
import { connectMongo, disconnectMongo } from './db'
import routes from './routes'
import { errorHandler } from './middlewares/errorHandler'


const app = new Hono()

app.use('*', errorHandler)

// Health
app.get('/', (c) => c.text('OK'))

// Tüm router'ları mount et
app.route('/', routes)

const port = Number(process.env.PORT) || 3000

async function bootstrap() {
  await connectMongo(process.env.MONGO_URL!)
  serve({ fetch: app.fetch, port })
  console.log(`➡️  http://localhost:${port}`)

  const shutdown = async () => {
    await disconnectMongo()
    process.exit(0)
  }
  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}

bootstrap()
