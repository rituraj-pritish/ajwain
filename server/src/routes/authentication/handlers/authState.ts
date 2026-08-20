import { getSessionCookie, SESSION_COOKIE } from "../session.js"
import { ObjectId } from "mongodb"
import { findOneInSessions } from "../collections.js"

export default async (req: Request, res: Response) => {
  try {
    const sessionId = getSessionCookie(req, SESSION_COOKIE)
    if(!sessionId) throw new Error('session missing in cookies')

    const session = await findOneInSessions({
      _id: new ObjectId(sessionId)
    })

    if(!session) throw new Error('session expired')

    if(new Date(session.ends_at).getTime() <= new Date().getTime()) {
      throw new Error('session expired')
    }

    return {email: session.email}
  } catch (error) {
    res.status(401).send({message: 'Not Authenticated'})
  }
}