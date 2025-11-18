//apif for payment gateway update book appointment etc
import validator from 'validator'
import isEmail from 'validator/lib/isEmail.js'
import bycrypt from 'bcrypt'
import userModel from '../models/userModel.js'
import jwt from 'jsonwebtoken'
import {v2 as cloudinary} from 'cloudinary'

//api to register user
const registerUser = async (req, res) => {
    try {
        //property destructuring
        const { name, email, password } = req.body//get from req.body

        if (!name || !password || !email) {
            return res.json({ success: false, message: "missing details" })
        }
        //validating email format
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "enter a valid email" })
        }

        if (password.length < 8) {
            return res.json({ success: false, message: "enter a strong password" })
        }
        // hashing user password
        const salt = await bycrypt.genSalt(10)
        const hashedPassword = await bycrypt.hash(password, salt)


        //saving pass in db
        const userData = {
            name,
            email,
            password: hashedPassword
        }

        const newUser = new userModel(userData)
        const user = await newUser.save()
        //creating token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
        res.json({ success: true, token })
    }
    catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await userModel.findOne({ email })

        if (!user) {
            return res.json({ success: false, message: "User doesn't exist" })
        }
        const isMatch = await bycrypt.compare(password, user.password)

        if (isMatch) {
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
            res.json({ success: true, token })

        }
        else {
            res.json({ success: false, message: "invalid password" })
        }
    }

    catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

//API to get user profile data

const getProfile = async (req, res) => {
    try {
        const userId = req.user.userId;
        const userData = await userModel.findById(userId).select('-password')
        res.json({ success: true, userData })
    }
    catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

//API to update user profile

const updateProfile = async(req,res)=>{
    try{
        const userId = req.user.userId
        const {name,phone,address,dob,gender}=req.body;
        // const imageFile = req.file

        if(!name || !phone || !dob || !gender){
            return res.json({success:false,message:"data missing"})
        }

        //update user property by above params
        await userModel.findByIdAndUpdate(userId,{name,phone,address:JSON.parse(address),dob,gender})

        // if(imageFile){
        //     // upload image to cloudinary
        //     const imageUpload = await cloudinary.uploader.upload(imageFile.path,{resource_type:'image'})
        //     const imageUrl = imageUpload.secure_url

        //     await userModel.findByIdAndUpdate(user)
        // }

        res.json({success:true,message:"data updated"})
    }
    catch(error){
console.log(error)
        res.json({ success: false, message: error.message })
    }

}

export { registerUser, loginUser,getProfile,updateProfile }