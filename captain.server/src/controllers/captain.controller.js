import Captain from "../models/captain.model.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

//register captain
export const registerCaptain = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existCaptain = await Captain.findOne({ email });
        if (existCaptain) {
            return res.status(400).json({ message: "email already exist" })
        }

        const hashPass = await bcrypt.hash(password, 10)

        const capData = await Captain.create({ name, email, password: hashPass });

        const token = jwt.sign({ id: capData._id }, process.env.TOKEN_SECRET, { expiresIn: "1h" })
        res.cookie('token', token)

        res.status(200).json({ message: "Captain registered Successfully" })
    } catch (err) {
        res.status(400).json({ message: "failed to register", error: err.message })
    }
}

//login Captain
export const loginCaptain = async (req, res) => {
    try {
        const { email, password } = req.body
        const existCap = await Captain.findOne({ email });
        if (!existCap) {
            return res.status(400).json({ message: "invalid email or password" })
        }

        const isMatch = await bcrypt.compare(password, existCap.password) //it will return true / false

        if(!isMatch){
            return res.status(400).json({message:"invalid password"})
        }

        const token = jwt.sign({ id: existCap._id }, process.env.TOKEN_SECRET, { expiresIn: "1h" })
        res.cookie('token', token)

        res.status(200).json({ message: "login done" })
    } catch (err) {
        res.status(400).json({ message: "failed to ligin", error: err.message })
    }
}

//logout Captian
export const logoutCaptain = async (req, res) => {
    try {
        res.clearCookie("token");
        res.status(200).json({ message: "logged out" })
    } catch (err) {
        res.status(400).json({ message: "failed to logout", error: err.message })
    }
}

//profile
export const profileCaptain = async(req,res)=>{
    try{
        res.send(req.captain);
        res.status(200).json({message:"fetched"})
    }catch(err){
        res.status(400).json({message:"unAuthorised",error:err.message})
    }
}

//availability update
export const availableUpdate = async(req,res)=>{
    try{
        const captain = req.captain;
        captain.isAvailable = !captain.isAvailable
        await captain.save();
        res.status(200).json({message:"availability updated",isAvailable:captain.isAvailable})
    }catch(err){
        res.status(400).json({message:"failed to update availability"})
    }
}