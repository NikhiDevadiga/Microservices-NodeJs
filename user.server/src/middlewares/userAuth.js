import User from "../models/user.model.js"
import jwt from "jsonwebtoken";

export const authUser = async (req, res, next) => {
    try {
        //get token from cookie
        const token = req.cookies?.token;
        if (!token) {
            return res.status(400).json({ message: "Unauthorised User" })
        }

        //verify token
        const decode = jwt.verify(token, process.env.TOKEN_SECRET);

        //find user
        const user = await User.findById(decode.id);
        if (!user) {
            return res.status(400).json({ message: "User not found" })
        }

        //attach user to request
        req.user = user;

        //go to controller
        next();
    } catch (error) {
        res.status(400).json({ message: "Invalid or Expired token", error: error.message })
    }
}