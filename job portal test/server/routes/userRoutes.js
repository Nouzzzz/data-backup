import express from 'express'
import { loginUser,registerUser,getUserdetails } from '../controllers/userController.js'
const router = express.Router()

router.post('/register',registerUser)
router.post('/login',loginUser)
router.get('/profile',getUserdetails)

export default router