import { Router } from "express";

import { registerUser  , loginUser , refreshAccessToken} from "../controllers/auth.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router=Router();

// Register user
router.post("/register", registerUser);
router.post("/login", loginUser);

router.post("/refresh-token", refreshAccessToken);

//Protected route
router.get("/profile",verifyJWT , (req,res)=>{
    return res.status(200).json({
    success: true,
    message: "User authenticated successfully",
    data: req.user
  });
})

export default router;