import BaseSQLModel from "./base.js";
import db from "../utils/db.js";

class User extends BaseSQLModel {
	constructor(userData) {
		super("users");

		this.username = userData?.username || null;
		this.password = userData?.password || null;
	}

	async createNewUser(user) {
		let { username, password } = user;

		try {
			const [result] = await db.query(
				"INSERT INTO users (username, password, email) VALUES (?, ?, ?)",
				[username, password, `${username}@voco.ee`]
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
