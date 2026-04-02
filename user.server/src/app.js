import express from "express"
import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "./db/db.js";
connectDB();
import userRoute from "../src/routes/user.route.js"
import cookieParser from "cookie-parser"

const app = express();
app.use(express.json());//Converts json into a JS object
app.use(express.urlencoded({ extended: true })) //Converts form data into a JS object
                                                //{ extended: true } Supports nested objects & arrays
app.use(cookieParser());

app.use("/api",userRoute);

export default app