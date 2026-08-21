import { type Request, type Response } from "express"

export default async (req: Request, res: Response) => {
  const {
    projectName,
    name,
    email,
    password
  } = req.body
  try {
    // create user
    const response = await fetch(process.env.AUTHENTICATION_ENDPOINT, {
      method: 'POST',
      body: JSON.stringify({name, email, password, type: 'register'}),
      headers: {
        'Content-Type': 'application/json'
      }
    })

    console.log('res', response)
    // create project
    // return project
    // all in transaction
  } catch (error) {
    console.log('err', error)
  }
}