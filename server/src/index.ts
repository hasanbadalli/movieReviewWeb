import { serve } from '@hono/node-server'
import { connectMongo, disconnectMongo } from "./db";
import { Hono } from "hono";
import 'dotenv/config'
import { UserModel } from './models/user.model';

const app = new Hono();

// Health
app.get('/', (c) => c.text('OK'))

// Create user
app.post('/users', async (c) => {
  try {
    const body = await c.req.json<{ email: string; name?: string }>()
    const created = await UserModel.create(body)
    return c.json(created, 201)
  } catch (e: any) {
    return c.json({ error: e.message }, 400)
  }
})

app.get('/users', async (c) => {
  const users = await UserModel.find().lean()
  return c.json(users)
})


app.get('/users/:id', async (c) => {
  const { id } = c.req.param()
  const user = await UserModel.findById(id).lean()
  if (!user) return c.json({ error: 'Not found' }, 404)
  return c.json(user)
})


app.put('/users/:id', async (c) => {
  const { id } = c.req.param()
  const body = await c.req.json<{ email?: string; name?: string }>()
  const updated = await UserModel.findByIdAndUpdate(id, body, { new: true, runValidators: true }).lean()
  if (!updated) return c.json({ error: 'Not found' }, 404)
  return c.json(updated)
})


app.delete('/users/:id', async (c) => {
  const { id } = c.req.param()
  const res = await UserModel.findByIdAndDelete(id).lean()
  if (!res) return c.json({ error: 'Not found' }, 404)
  return c.json({ ok: true })
})

const port = Number(process.env.PORT) || 3000;

async function bootstrap() {
  await connectMongo(process.env.MONGO_URL!);
  serve({ fetch: app.fetch, port });
  console.log(`➡️  http://localhost:${port}`);

  // Graceful shutdown (CTRL+C)
  process.on("SIGINT", async () => {
    await disconnectMongo();
    process.exit(0);
  });
  process.on("SIGTERM", async () => {
    await disconnectMongo();
    process.exit(0);
  });
}

bootstrap();