import express, { type Router } from 'express'

import {
  create
} from '@/routes/projects/handlers/index.js'

const router: Router = express.Router()

router.use(express.json())

router.route('/')
  .post(create)

export default router