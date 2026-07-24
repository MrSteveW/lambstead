import { Hono } from 'hono'
import { handle } from 'hono/aws-lambda'
import { GetCommand } from '@aws-sdk/lib-dynamodb'
import { ScanCommand } from '@aws-sdk/lib-dynamodb'
import { PutCommand } from '@aws-sdk/lib-dynamodb'
import { vValidator } from '@hono/valibot-validator'
import * as v from 'valibot'
import { clearAdminSession, hashPassword, requireAdmin, setAdminSession, verifyPassword } from './auth'
import { docClient } from './db'

const ADMINS_TABLE = 'lambstead-dev-admins'

const CreateUserSchema = v.object({
  name: v.pipe(v.string(), v.nonEmpty('Name is required')),
  email: v.pipe(v.string(), v.email('Invalid email address')),
})

const LoginSchema = v.object({
  username: v.pipe(v.string(), v.nonEmpty('Username is required')),
  password: v.pipe(v.string(), v.nonEmpty('Password is required')),
})

const UpdateAdminSchema = v.object({
  email: v.optional(v.pipe(v.string(), v.email('Invalid email address'))),
  currentPassword: v.optional(v.string()),
  newPassword: v.optional(v.pipe(v.string(), v.minLength(8, 'Password must be at least 8 characters'))),
})

export const app = new Hono<{ Variables: { adminUsername: string } }>()

import { cors } from 'hono/cors'

app.use('/*', cors({
  origin: 'http://localhost:5173',
  credentials: true,
}))

app.use('/admin/*', requireAdmin)

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.post('/login', vValidator('json', LoginSchema), async (c) => {
  const { username, password } = c.req.valid('json')

  const result = await docClient.send(
    new GetCommand({ TableName: ADMINS_TABLE, Key: { username } })
  )
  const admin = result.Item

  if (!admin || !verifyPassword(password, admin.passwordHash)) {
    return c.json({ error: 'Invalid credentials' }, 401)
  }

  await setAdminSession(c, username)
  return c.json({ username, email: admin.email ?? null })
})

app.post('/logout', (c) => {
  clearAdminSession(c)
  return c.json({ ok: true })
})

app.get('/admin/me', async (c) => {
  const username = c.get('adminUsername')
  const result = await docClient.send(
    new GetCommand({ TableName: ADMINS_TABLE, Key: { username } })
  )
  return c.json({ username, email: result.Item?.email ?? null })
})

app.patch('/admin/me', vValidator('json', UpdateAdminSchema), async (c) => {
  const username = c.get('adminUsername')
  const { email, currentPassword, newPassword } = c.req.valid('json')

  const result = await docClient.send(
    new GetCommand({ TableName: ADMINS_TABLE, Key: { username } })
  )
  const admin = result.Item
  if (!admin) return c.json({ error: 'Not found' }, 404)

  if (newPassword) {
    if (!currentPassword || !verifyPassword(currentPassword, admin.passwordHash)) {
      return c.json({ error: 'Current password is incorrect' }, 400)
    }
    admin.passwordHash = hashPassword(newPassword)
  }

  if (email) admin.email = email

  await docClient.send(new PutCommand({ TableName: ADMINS_TABLE, Item: admin }))
  return c.json({ username, email: admin.email ?? null })
})

app.post('/forgot-password', (c) => {
  return c.json({ error: 'Password reset via email is not configured yet' }, 501)
})

app.get('/admin', async (c) => {
  const result = await docClient.send(
    new ScanCommand({ TableName: 'lambstead-dev-bookings' })
  )
  return c.json(result.Items ?? [])
})



export const handler = handle(app)