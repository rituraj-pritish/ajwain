import { type Request, type Response } from "express"

import { insertIntoProjects, insertIntoUserProjects } from "../tables.js"

export default async (req: Request, res: Response) => {
  const {
    projectName,
    name,
    email,
    password
  } = req.body
  try {
    const userRes = await fetch(process.env.AUTHENTICATION_ENDPOINT!, {
      method: 'post',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({name, email, password, type: 'register'}),
    })
    const userData = await userRes.json()
    if(!userRes.ok) throw userData
    
    const project = await insertIntoProjects(
      {name: projectName},
      {id: true}
    )

    await insertIntoUserProjects(
      {email, project_id: project.id}
    )

    res.status(200).end()
  } catch (error) {
    res.status(500).send(error)
  }
}