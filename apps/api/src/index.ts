import { Hono } from 'hono'
import { handle } from 'hono/aws-lambda'
import { GetCommand } from '@aws-sdk/lib-dynamodb'
import { ScanCommand } from '@aws-sdk/lib-dynamodb'
import { PutCommand } from '@aws-sdk/lib-dynamodb'
import { vValidator } from '@hono/valibot-validator'
import * as v from 'valibot'
import { docClient } from './db'

const CreateUserSchema = v.object({
  name: v.pipe(v.string(), v.nonEmpty('Name is required')),
  email: v.pipe(v.string(), v.email('Invalid email address')),
})

export const app = new Hono()

import { cors } from 'hono/cors'

app.use('/*', cors({
  origin: 'http://localhost:5173',
}))

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.get('/users', async (c) => {
  const result = await docClient.send(
    new ScanCommand({ TableName: 'lambstead-dev-users' })
  )
  return c.json(result.Items ?? [])
})

app.get('/users/:id', async (c) => {
  const result = await docClient.send(new GetCommand({
    TableName: 'lambstead-dev-users',
    Key: { userId: c.req.param('id') },
  }))
  return c.json(result.Item ?? {})
})

app.post('/users', vValidator('json', CreateUserSchema), async (c) => {
  const { name, email } = c.req.valid('json')
  const user = { userId: crypto.randomUUID(), name, email }

  await docClient.send(new PutCommand({
    TableName: 'lambstead-dev-users',
    Item: user,
  }))

  return c.json(user, 201)
})

export const handler = handle(app)