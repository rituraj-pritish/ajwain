import { type Request, type Response } from "express"

import { SESSION_COOKIE } from "../session.js"
import { deleteOneInSessions } from "../collections.js"

export default async (req: Request, res: Response) => {
  try {
    const response = await fetch(process.env.AUTHENTICATION_ENDPOINT!, {
      headers: {
        Cookie: req.headers.cookie!
      }
    })
    if(!response.ok) throw new Error('Not authenticated')
    const data = await response.json()

    await deleteOneInSessions({email: data.email})

    res.clearCookie(SESSION_COOKIE)
    res.send(200)
  } catch (error) {
    res.statusCode = 400
    res.send(error)
  }
}