import { type Request, type Response } from "express"

import { getHash, isEmpty, validateEmail, validatePassword } from "../utils.js"
import { ERROR_FIELD_PROPERTY, ValidationError } from "../errors.js"
import { SESSION_COOKIE, SESSION_DURATION_IN_HOURS } from "../session.js"
import { addToSessions } from "../collections.js"
import { insertIntoUsers } from "../tables.js"

type Body = {
  name: string;
  email: string;
  password: string;
}

export default async (req: Request<null, object, Body>, res: Response) => {
  const {
    name, email, password 
  } = req.body
  try {
    isEmpty(name, 'name')
    validateEmail(email)
    validatePassword(password)

    const passwordHash = getHash(password)

    const [user] = await insertIntoUsers(
      {name, email, password: passwordHash},
      'returning id'
    )

    const ends_at = new Date()
    ends_at.setHours(ends_at.getHours() + SESSION_DURATION_IN_HOURS)

    const session = await addToSessions({
        user_id: user.id,
        email,
        starts_at: new Date().toISOString(),
        ends_at: ends_at.toISOString()
    })

    res.cookie(SESSION_COOKIE, session.insertedId.toString(), { maxAge: (1000 * 60 * 60) * SESSION_DURATION_IN_HOURS })
    res.status(200).send({ message: 'Registration Successful' })
  } catch (error: any) {
    if(error[ERROR_FIELD_PROPERTY]) {
      res.status(400).send(error)
    } 
    if(error.code === '23505') {
      res.status(400).send(new ValidationError('email', 'already exists'))
    }
  }
}