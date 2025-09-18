import BaseSQLModel from "./base.js";
import db from "../utils/db.js";

class User extends BaseSQLModel {
	constructor(userData) {
		super("users");
	}

	async createNewUser(user) {
		let { username, password, email, role } = user;

		this.username = username || null;
		this.password = password || null;
		this.email = email || `${this.username}@voco.ee`;
		this.role = role || "user";

		try {
			const [result] = await db.query(
				"INSERT INTO users (username, password, email, role) VALUES (?, ?, ?, ?)",
				[username, password, this.email, this.role]
			);

			const insertId = result?.insertId ?? null;

			return insertId > 0 ? insertId : false;
		} catch (err) {
			throw err;
		}
	}

	async findByUsername(username) {
		return await super.findOneByField("username", username);
	}
}

export default User;
