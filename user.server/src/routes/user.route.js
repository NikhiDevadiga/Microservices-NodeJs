import express from "express";
import {registerUser,loginUser,logoutUser,profileUser} from "../controllers/user.controller.js"
import {authUser} from "../middlewares/userAuth.js" 

const router = express.Router();

router.post("/registerUser",registerUser);
router.post("/loginUser",loginUser);
router.get("/logoutUser",logoutUser);
router.get("/profileUser",authUser,profileUser);

export default router;