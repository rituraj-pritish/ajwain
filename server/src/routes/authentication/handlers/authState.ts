import { type Request, type Response } from "express"

import { getSessionCookie } from "../session.js"
import { findOneInSessions } from "../collections.js"

export default async (req: Request, res: Response) => {
  try {
    const sessionId = getSessionCookie(req)
    if(!sessionId) throw new Error('session missing in cookies')

    const session = await findOneInSessions({
      _id: sessionId
    })
    if(!session) throw new Error('session expired')

    if(new Date(session.ends_at).getTime() <= new Date().getTime()) {
      throw new Error('session expired')
    }

    res.send({email: session.email, user_id: session.user_id})
  } catch(err) {
    res.status(401).send({message: 'Not Authenticated'})
  }
}