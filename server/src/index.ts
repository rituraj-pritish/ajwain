import express from 'express'

import authentication from '@/routes/authentication/route.js'
// import projects from '@/routes/projects/route.js'

const app = express()

const PORT = process.env.PORT

const ENDPOINTS = {
    AUTHENTICATION: '/authentication',
    PROJECTS: '/projects'
}

app.get('/postgres', (req, res) => {
    fetch('http://postgres:8010/')
        .then(resp => {
            return resp.text()
        })
        .then(data => {
            console.log('res', data)

            res.send(data)
        })
})

app.get('/mongo', (req, res) => {
    fetch('http://mongo:8020/')
        .then(resp => {
            return resp.text()
        })
        .then(data => {
            console.log('res', data)

            res.send(data)
        })
})

app.use(ENDPOINTS.AUTHENTICATION, authentication)
// app.use(ENDPOINTS.PROJECTS, projects)

app.listen(
    PORT,
    () => console.log(`listening on ${PORT}`)
)