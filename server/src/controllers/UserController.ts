import { Context } from 'hono'
import { HTTPException } from 'hono/http-exception'
import {
  createUser,
  getUserById,
  updateUserById,
  deleteUserById,
  getUsers,
} from '../services'

export async function create(c: Context) {
  try {
    const body = await c.req.json<{ email: string; name?: string }>()
    const created = await createUser(body)
    return c.json(created, 201)
  } catch (e: any) {
    throw new HTTPException(400, { message: e.message })
  }
}

export async function list(c: Context) {
  const users = await getUsers()
  return c.json(users)
}

export async function get(c: Context) {
  const { id } = c.req.param()
  const user = await getUserById(id)
  if (!user) throw new HTTPException(404, { message: 'Not found' })
  return c.json(user)
}

export async function update(c: Context) {
  const { id } = c.req.param()
  const body = await c.req.json<{ email?: string; name?: string }>()
  const updated = await updateUserById(id, body)
  if (!updated) throw new HTTPException(404, { message: 'Not found' })
  return c.json(updated)
}

export async function delete_(c: Context) { 
  const { id } = c.req.param()
  const ok = await deleteUserById(id)
  if (!ok) throw new HTTPException(404, { message: 'Not found' })
  return c.json({ ok: true })
}


export const deleteUser = delete_
