import express from "express";
import proxy from "express-http-proxy";
import cors from "cors"

const app = express();

app.use(cors());

app.use("/user", proxy("http://localhost:3001"));
app.use("/captain", proxy("http://localhost:3002"))

app.listen(3000, () => {
    console.log("Gateway server started on 3000")
})

