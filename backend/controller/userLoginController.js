import User from '../schema/userSchema.js'
import bcrypt from 'bcrypt'
import { generateToken } from '../config/jwtToken.js';

export const signUp = async (req,res, next) => {
    try{
        const {name , email, password} = req.body;
        if(!name || !email || !password) {
            return res.status(400).json({message : "Somethin error"})
        }

        const emailReg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if(!emailReg.test(email)) {
            return res.status(400).json({message : "Email is Invalid format"})
        }

        const nameReg =  /^[a-zA-Z\s-]+$/;
        if(!nameReg.test(name)) {
            return res.status(400).json({message : "Please Enter Correct name "})
        }

        const isDup = await User.findOne({email})
        if(isDup) {
            return res.status(400).json({message : "Email is already exists"})
        }
        if(password.length <=5) {
             return res.status(400).json({message : "Password length must be 6 character"})
        }

        const hasPass = await bcrypt.hash(password , 10);
        const user = new User({
            name,
            email,
            password : hasPass
        })
        await user.save();

        const token = generateToken(user)
        return res.status(200).json({message : "User Created Successfully", token})
        
        
    }catch(err) {
        next(err)
    }
}

export const login = async (req,res,next) => {
    try{
        const {email ,password} = req.body;
        if(!email || !password) {
            return res.status(400).json({message : "Something wrong!"})
        }

        const user = await User.findOne({email})
        if(!user) {
            return res.status(404).json({message : "User not found"})
        }

        const hasPass = await bcrypt.compare(password, user.password)
        if(!hasPass) {
            return res.status(400).json({message : "Password is incorrect"})
        }

        const token = generateToken(user)
        res.status(200).json({message : "Login successfully", token})


    }catch(err) {
        next(err)
    } 
}

