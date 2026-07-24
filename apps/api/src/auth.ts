import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import type { Context } from 'hono'
import { createMiddleware } from 'hono/factory'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'
import { SignJWT, jwtVerify } from 'jose'

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET)
export const SESSION_COOKIE = 'admin_session'

export function hashPassword(password: string): string {
  const salt = randomBytes(16)
  const hash = scryptSync(password, salt, 64)
  return `${salt.toString('hex')}:${hash.toString('hex')}`
}

export function verifyPassword(password: string, stored: string): boolean {
  const [saltHex, hashHex] = stored.split(':')
  const hash = Buffer.from(hashHex, 'hex')
  const candidate = scryptSync(password, Buffer.from(saltHex, 'hex'), 64)
  return candidate.length === hash.length && timingSafeEqual(candidate, hash)
}

export function generateTempPassword(): string {
  return randomBytes(9).toString('base64url')
}

async function signAdminToken(username: string): Promise<string> {
  return new SignJWT({ sub: username })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('12h')
    .sign(JWT_SECRET)
}

export async function setAdminSession(c: Context, username: string) {
  const token = await signAdminToken(username)
  setCookie(c, SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Lax',
    path: '/',
    maxAge: 60 * 60 * 12,
  })
}

export function clearAdminSession(c: Context) {
  deleteCookie(c, SESSION_COOKIE, { path: '/' })
}

export const requireAdmin = createMiddleware<{ Variables: { adminUsername: string } }>(
  async (c, next) => {
    const token = getCookie(c, SESSION_COOKIE)
    if (!token) return c.json({ error: 'Unauthorized' }, 401)

    try {
      const { payload } = await jwtVerify(token, JWT_SECRET)
      c.set('adminUsername', payload.sub as string)
    } catch {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    await next()
  }
)
