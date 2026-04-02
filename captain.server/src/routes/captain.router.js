import express from "express"
import {registerCaptain, loginCaptain, logoutCaptain,profileCaptain, availableUpdate} from "../controllers/captain.controller.js"
import { authCaptain } from "../middleware/authCaptain.js";

const router = express.Router();

router.post("/registerCaptain",registerCaptain)
router.post("/loginCaptain",loginCaptain)
router.post("/logoutCaptain",logoutCaptain)
router.get("/capProfile",authCaptain,profileCaptain)
router.post("/updateAvailable",authCaptain,availableUpdate)

export default router