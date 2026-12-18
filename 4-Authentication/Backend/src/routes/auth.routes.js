import express from "express";
import userController from "../controllers/user.controller.js";

const router = express.Router()

// User Routes

router.post("/register", userController.registerUser)

router.get("/me", userController.getMeUser)

router.post("/refresh", userController.refreshUserTokens)

export default router