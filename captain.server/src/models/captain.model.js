import mongoose from "mongoose"

const captainSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minLength: 3
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        minLength: 6
    },
    isAvailable: {
        type: Boolean,
        default: false
    }
}, { timestamps: true })


const Captain = new mongoose.model("Captain", captainSchema);
export default Captain;