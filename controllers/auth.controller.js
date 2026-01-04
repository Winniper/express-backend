import mongoose from "mongoose"
import User from "../models/user.model.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { JWT_EXPIRE, JWT_SECRET } from "../config/env.js"

export const signUp = async (req, res, next) => {
    const session = await mongoose.startSession()
    session.startTransaction()

    try {
        const { name, email, password } = req.body

        const existingUser = await User.findOne({ email })

        if (existingUser) {
            const error = new Error('This email already exists.')
            error.statusCode = 409
            throw error
        }

        //hasing the password
        const salt = await bcrypt.genSalt(10)
        const hashedPw = await bcrypt.hash(password, salt)

        const newUsers = await User.create([{ name, email, password: hashedPw }], { session })

        const token = jwt.sign({ userId: newUsers[0]._id }, JWT_SECRET, { expiresIn: JWT_EXPIRE })

        await session.commitTransaction()
        session.endSession()

        res.status(201).json({
            success: true,
            message: "New user has been created",
            data: {
                token,
                user: newUsers[0],
            }
        })
    } catch (error) {
        await session.abortTransaction()
        session.endSession()
        next(error)
    }
}

export const signIn = async (req, res, next) => { 
    try{
        const { email, password } = req.body

        const user = await User.findOne({email})

        if (!user) {
            const error = new Error("This user dosen't exist")
            error.statusCode = 404
            throw error
        }

        const isPwValid = await bcrypt.compare(password, user.password)

        if (!isPwValid) {
            const error = new Error("The password is not valid")
            error.statusCode = 401
            throw error
        }

        const token = jwt.sign ({userId : user._id}, JWT_SECRET, {expiresIn : JWT_EXPIRE})

        res.status(200).json({
            success : true,
            message : "SignIn successfull",
            data : {
                token,
                user,
            }
        })
    }catch(error){
        next(error)
    }
}

export const signOut = (req, res, next) => { }