import { insertInto } from "@/db/postgres.js"
import { getHash, validateEmail, validatePassword } from "../utils.js"
import { ERROR_FIELD_PROPERTY, ValidationError } from "../errors.js"
import { addToCollection } from "@/db/mongo.js"
import { SESSION_COOKIE, SESSION_DURATION_IN_HOURS } from "../session.js"
import { addToSessions } from "../collections.js"

export default async (req: Request, res: Response) => {
  const {
    email, password 
  } = req.body
  try {
    validateEmail(email)
    validatePassword(password)

    const passwordHash = getHash(password)

    await insertInto(
      "USERS",
      {email, password: passwordHash}
    )

    const ends_at = new Date()
    ends_at.setHours(ends_at.getHours() + SESSION_DURATION_IN_HOURS)

    const session = await addToSessions({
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