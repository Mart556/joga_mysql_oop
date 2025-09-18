import UserModel from "../models/user.js";
import bcrypt from "bcrypt";

class UserController extends UserModel {
	constructor() {
		super();
	}

	async register(res, req) {
		const userData = {
			username: req.body.username,
			password: req.body.password && (await bcrypt.hash(password, 10)),
		};

		let newUserId = await super.createNewUser(userData);

		if (newUserId) {
			res
				.status(201)
				.send({ id: newUserId, message: "User registered successfully" });
		} else {
			res.status(400).send({ message: "Error registering user" });
			throw new Error("Error registering user");
		}
	}

	async login(req, res) {
		const userData = {
			username: req.body.username,
			password: req.body.password,
		};

		let user = await super.findByUsername(userData.username);

		if (user && (await bcrypt.compare(userData.password, user.password))) {
			req.session.user = { id: user.id, username: user.username };
			req.session.isAuthenticated = true;

			req.session.save((err) => {
				if (err) console.error("Session save error:", err);
			});

			res
				.status(200)
				.send({ message: "Login successful", success: true, role: user.role });
		} else {
			res.status(401).send({ message: "Invalid credentials" });
		}
	}

	async logout(req, res) {
		req.session.destroy((err) => {
			if (err) {
				console.error("Session destruction error:", err);
				return res.status(500).send({ message: "Logout failed" });
			}
			res.clearCookie("connect.sid");
			res.status(200).send({ message: "Logout successful" });
		});
	}
}

export default UserController;
