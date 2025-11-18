import express from 'express'
import { getProfile, loginUser, registerUser, updateProfile } from '../controllers/userController.js'
import authUser from '../middlewares/authUser.js'

const userRouter = express.Router()

userRouter.post('/register',registerUser)
userRouter.post('/login',loginUser)

userRouter.get('/get-profile',authUser,getProfile)//whenever get user profile we will get a header auth user and then profile

userRouter.post('/update-profile',authUser,updateProfile)
// upload.single("image")

export default userRouter