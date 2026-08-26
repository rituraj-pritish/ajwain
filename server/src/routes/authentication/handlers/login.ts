import { type Request, type Response } from "express"

import { addToSessions, findOneInSessions, updateOneInSessions } from "../collections.js"
import { SESSION_COOKIE, SESSION_DURATION_IN_HOURS } from "../session.js"
import { selectFromUsers } from "../tables.js"
import { compareHash, validateEmail, validatePassword } from "../utils.js"

export default async (req: Request, res: Response) => {
  try {
    validateEmail(req.body.email)
    validatePassword(req.body.password)

    const [user] = await selectFromUsers({email: req.body.email})
    if(!user) throw new Error('Not Authenticated')
      
    const doesPasswordMatch = compareHash(user.password, req.body.password)

    if(!doesPasswordMatch) throw new Error('Not Authenticated')
      console.log('3')
    
    const existingSession = await findOneInSessions({email: req.body.email})
      console.log('4')
    
    const ends_at = new Date()
    ends_at.setHours(ends_at.getHours() + SESSION_DURATION_IN_HOURS)

    let session
    if(existingSession) {
      console.log('1')
      await updateOneInSessions({email: req.body.email}, {
        ends_at 
      })
    } else {
      console.log('2')
      session = await addToSessions({
        user_id: user.id,
        email: req.body.email,
        starts_at: new Date().toISOString(),
        ends_at: ends_at.toISOString()
      })
    }

    res.cookie(
      SESSION_COOKIE, 
      existingSession ? existingSession._id.toString() : session!.insertedId.toString(), 
      { maxAge: (1000 * 60 * 60) * SESSION_DURATION_IN_HOURS }
    )
    res.status(200).send({ message: 'Login Successful' })   
  } catch (error: any) {
    console.log('err', error)
    res.status(400).send({ message: 'Login unsuccessfull', error: error.message })   
  }
}