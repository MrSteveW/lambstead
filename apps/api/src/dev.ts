import 'dotenv/config'
import { serve } from '@hono/node-server'
import { app } from './index'

serve({ fetch: app.fetch, port: 3000 })
console.log('Local API running on http://localhost:3000')