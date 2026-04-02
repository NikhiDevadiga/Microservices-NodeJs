import Captain from "../models/captain.model.js";
import jwt from "jsonwebtoken";

export const authCaptain = async (req, res, next) => {
    try {
        const token = req.cookies?.token;
        if (!token) {
            return res.status(400).json({ message: "Unauthorised Captain" })
        }

        //verify token
        const decode = jwt.verify(token, process.env.TOKEN_SECRET);

        //find user
        const captain = await Captain.findById(decode.id).select("-password");;
        if (!captain) {
            return res.status(400).json({ message: "Captain not found" })
        }

        req.captain = captain;

        next();
    } catch (err) {
        res.status(400).json({ message: "token time out", error: err.message })
    }
}