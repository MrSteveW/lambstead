import 'dotenv/config'
import { PutCommand } from '@aws-sdk/lib-dynamodb'
import { generateTempPassword, hashPassword } from './auth'
import { docClient } from './db'

const TABLE_NAME = 'lambstead-dev-admins'
const usernames = ['admin1', 'admin2']

async function seed() {
  for (const username of usernames) {
    const tempPassword = generateTempPassword()

    await docClient.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: {
          username,
          passwordHash: hashPassword(tempPassword),
          email: null,
        },
      })
    )

    console.log(`Seeded admin "${username}" — temp password: ${tempPassword}`)
  }

  console.log('Done. Passwords above are shown once — save them now.')
}

seed().catch((err) => {
  console.error('Seeding failed:', err)
})
