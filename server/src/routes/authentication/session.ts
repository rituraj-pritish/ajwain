import { type Request } from "express"

export const SESSION_COOKIE = 'session'
export const SESSION_DURATION_IN_HOURS = 1


export function getSessionCookie (req: Request) {
  const cookies = req.headers.cookie?.split('; ')
  const cookie = cookies?.find(cookie => cookie.startsWith(SESSION_COOKIE))
  const sessionCookie = cookie?.replace(`${SESSION_COOKIE}=`, '')
  if(sessionCookie === 'undefined') return undefined
  return sessionCookie
}