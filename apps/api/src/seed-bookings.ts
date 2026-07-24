import 'dotenv/config'
import { PutCommand } from '@aws-sdk/lib-dynamodb'
import { docClient } from './db'

const TABLE_NAME = 'lambstead-dev-bookings'

const bookings = [
  { bookingId: '1', name: 'Alice Seed', date: '24/07/2026' },
  { bookingId: '2', name: 'Bob Seed', email: '25/07/2026' },
  { bookingId: '3', name: 'Carol Seed', email: '26/07/2026' },
]

async function seed() {
  for (const booking of bookings) {
    await docClient.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: booking,
      })
    )
    console.log(`Seeded booking: ${booking.bookingId} (${booking.name})`)
  }
  console.log('Done seeding.')
}

seed().catch((err) => {
  console.error('Seeding failed:', err)
})