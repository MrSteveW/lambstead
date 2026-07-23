// apps/api/src/seed.ts
import 'dotenv/config'
import { PutCommand } from '@aws-sdk/lib-dynamodb'
import { docClient } from './db'

const TABLE_NAME = 'lambstead-dev-users'

const users = [
  { userId: '1', name: 'Alice Seed', email: 'alice@example.com' },
  { userId: '2', name: 'Bob Seed', email: 'bob@example.com' },
  { userId: '3', name: 'Carol Seed', email: 'carol@example.com' },
]

async function seed() {
  for (const user of users) {
    await docClient.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: user,
      })
    )
    console.log(`Seeded user: ${user.userId} (${user.name})`)
  }
  console.log('Done seeding.')
}

seed().catch((err) => {
  console.error('Seeding failed:', err)
})