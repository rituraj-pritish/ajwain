import express, { type Router } from 'express'

import {
  authState,
  register,
  login,
  logout
} from '@/routes/authentication/handlers/index.js'

const router: Router = express.Router()

router.use(express.json())

router.route('/')
  .post((req, res) => {
    if(req.body.type === 'register') {
      register(req, res)
    } else {
      login(req, res)
    }
  })

  .get(authState)
  
  .put(logout)

export default router
