import express from 'express'

import authentication from '@/routes/authentication/route.js'
import projects from '@/routes/projects/route.js'

const app = express()

const PORT = process.env.PORT

const ENDPOINTS = {
    AUTHENTICATION: '/authentication',
    PROJECTS: '/projects'
}

app.use(ENDPOINTS.AUTHENTICATION, authentication)
app.use(ENDPOINTS.PROJECTS, projects)

app.listen(
    PORT,
    () => console.log(`listening on ${PORT}`)
)