import { SESSION_COOKIE } from "../session.js"

export default async (req: Request, res: Response) => {
  try {
    const response = await fetch('http://localhost:8000/authentication', {
      headers: {
        Cookie: req.headers.cookie
      }
    })
    
    if(!response.ok) throw new Error('Not authenticated')

    res.clearCookie(SESSION_COOKIE)
    res.send(200)
  } catch (error) {
    res.sendStatus(400)
  }
}