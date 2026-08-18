import { cookies } from 'next/headers'
import { validateNsrDomain } from './domain-validation'

export { validateNsrDomain } from './domain-validation'

export interface UserSession {
  id: string
  name: string
  email: string
  role: 'SUPER_ADMIN' | 'ADMIN'
}

const COOKIE_NAME = 'nsr_session_token'

export async function setAuthSession(user: UserSession) {
  const cookieStore = await cookies()
  const tokenPayload = Buffer.from(JSON.stringify(user)).toString('base64')
  
  cookieStore.set(COOKIE_NAME, tokenPayload, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })
}

export async function getAuthSession(): Promise<UserSession | null> {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get(COOKIE_NAME)?.value
    if (!token) return null

    const jsonStr = Buffer.from(token, 'base64').toString('utf-8')
    const user = JSON.parse(jsonStr) as UserSession

    if (!user || !user.email || !validateNsrDomain(user.email)) {
      return null
    }

    return user
  } catch {
    return null
  }
}

export async function clearAuthSession() {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
}
