import { type Request, type Response } from "express"

import { SESSION_COOKIE } from "../session.js"
import { deleteOneInSessions } from "../collections.js"

export default async (req: Request, res: Response) => {
  try {
    const response = await fetch(process.env.BASE_URL + '/authentication', {
      headers: {
        Cookie: req.headers.cookie!
      }
    })
    
    if(!response.ok) throw new Error('Not authenticated')

    const data = await response.json()

    await deleteOneInSessions({email: data.email})

    res.clearCookie(SESSION_COOKIE)
    res.send(200)
  } catch {
    res.sendStatus(400)
  }
}