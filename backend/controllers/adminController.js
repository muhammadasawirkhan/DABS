import validator from "validator"
import bcrypt from "bcrypt"
import doctorModel from "../models/doctorModel.js"
import jwt from 'jsonwebtoken'

const addDoctor = async (req, res) => {
  try {
    const { name, email, password, speciality, degree, experience, about, fees, address,available } = req.body

    console.log({ name, email, password, speciality, degree, experience, about, fees, address })

    if (!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address) {
      return res.json({ success: false, message: "incomplete details" })
    }

    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "enter a valid email" })
    }

    if (password.length < 8) {
      return res.json({ success: false, message: "enter a strong password" })
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    // default image
    const imageUrl = "https://via.placeholder.com/150"

    const doctorData = {
      name,
      email,
      image: imageUrl,
      password: hashedPassword,
      speciality,
      degree,
      experience,
      about,
      fees,
      address,
      available,
      //    JSON.parse(address)
      date: Date.now(),
    }

    const newDoctor = new doctorModel(doctorData)
    await newDoctor.save()

    res.json({ success: true, message: "doctor added successfully" })
  }

  catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body

    if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
      const token = jwt.sign(email + password, process.env.JWT_SECRET)
      res.json({ success: true, token })
    }
    else {
      res.json({ success: false, message: 'invalid credentials' })
    }
  }

  catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

//api to get all doctors list for admin panel

const allDoctors = async (req,res)=>{
  try{
    const doctors = await doctorModel.find({}).select('-password')//removing password from drs response
    res.json({success:true,doctors})
  }
  catch (error) {
    console.log(error)
    res.json({ success: false, message: error.message })
  }
}

export { addDoctor, loginAdmin,allDoctors }
