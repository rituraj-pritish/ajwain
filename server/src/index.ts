import express from 'express'

import authentication from '@/routes/authentication/route.js'

const app = express()

const PORT = process.env.PORT

const ENDPOINTS = {
    AUTHENTICATION: '/authentication'
}

app.use(ENDPOINTS.AUTHENTICATION, authentication)

app.listen(
    PORT,
    () => console.log(`listening on ${PORT}`)
)