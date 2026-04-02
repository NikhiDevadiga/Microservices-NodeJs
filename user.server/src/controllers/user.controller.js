import User from "../models/user.model.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

//user registration
export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existMail = await User.findOne({ userEmail: email });

        if (existMail) {
            return res.status(400).json({ message: "existing mail id" })
        }

        const hashPass = await bcrypt.hash(password, 10);

        const userData = new User({
            userName: name,
            userEmail: email,
            userPassword: hashPass
        })

        await userData.save();

        const token = jwt.sign({ id: userData._id }, process.env.TOKEN_SECRET, { expiresIn: "1h" })
        res.cookie('token', token);

        res.status(200).json({ message: "User registered successfully" })
    } catch (err) {
        res.status(400).json({ message: "Failed to register user", error: err.message })
    }
}

//login
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const existuser = await User.findOne({ userEmail: email });

        if (!existuser) {
            return res.status(400).json({ message: "invalid user or password" });
        }

        const isMatch = await bcrypt.compare(password, existuser.userPassword);
        if (!isMatch) {
            return res.status(400).json({ message: "Wrong Password" });
        }

        const token = jwt.sign({ id: existuser._id }, process.env.TOKEN_SECRET, { expiresIn: "1h" });
        res.cookie('token', token)

        res.status(200).json({
            message: "login Done", token, user: {
                id: existuser._id,
                name: existuser.userName,
                email: existuser.userEmail
            }
        })
    } catch (err) {
        res.status(400).json({ message: "failed to login", error: err.message })
    }
}

//logout
export const logoutUser = async (req, res) => {
    try {
        res.clearCookie("token");
        res.status(200).json({ message: "logout done" })
    } catch (err) {
        res.status(400).json({ message: "failed to logout" })
    }
}

//profile
export const profileUser = async (req, res) => {
    try {
        res.send(req.user);
    } catch (err) {
        res.status(400).json({ message: "failed to load", error: err.message })
    }
}

