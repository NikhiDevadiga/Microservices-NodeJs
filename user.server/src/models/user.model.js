import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
        trim: true,
        minLength: 3
    },
    userEmail: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format"
        ]
    },
    userPassword: {
        type: String,
        required: true,
        minLength: 6
    }
}, { timestamps: true })

const User = mongoose.model("User", userSchema);
export default User;