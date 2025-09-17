import express from "express";
const router = express.Router();
import User from "../controllers/user.js";
import bcrypt from "bcrypt";

const userControllerClass = new User();

router.post("/register", async (req, res) => {
	userControllerClass.register(req, res);
});

router.post("/login", async (req, res) => {
	userControllerClass.login(req, res);
});

router.post("/logout", async (req, res) => {
	userControllerClass.logout(req, res);
});

export default router;
