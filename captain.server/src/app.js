import express from "express"
import dotenv from "dotenv"
dotenv.config();
import { connect } from "./db/db.js";
connect()
import cookieParser from "cookie-parser"
import captainRoute from "../src/routes/captain.router.js"

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/api",captainRoute);

export default app;