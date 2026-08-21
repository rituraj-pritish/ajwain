import express, { type Router } from 'express'

import {
  get,
  create
} from '@/routes/projects/handlers/index.js'

const router: Router = express.Router()

router.use(express.json())

router.route('/')
  // .get(get)
  
  .post(create)

export default router