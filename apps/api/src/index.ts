import { Hono } from 'hono'
import { handle } from 'hono/aws-lambda'
import { GetCommand } from '@aws-sdk/lib-dynamodb'
import { docClient } from './db'

export const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.get('/users/:id', async (c) => {
  const result = await docClient.send(new GetCommand({
    TableName: 'lambstead-dev-users',
    Key: { userId: c.req.param('id') },
  }))
  return c.json(result.Item ?? {})
})

export const handler = handle(app)