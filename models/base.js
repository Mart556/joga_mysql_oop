import pool from "../utils/db.js";

class BaseSQLModel {
	constructor(tableName) {
		this.tableName = tableName;
	}

	executeQuery(query, params) {
		console.log(query, params);
		return new Promise((resolve, reject) => {
			pool
				.query(query, params || [])
				.then(([results]) => {
					resolve(results);
				})
				.catch((err) => {
					reject(err);
				});
		});
	}

	async findAll() {
		const query = `SELECT * FROM ${this.tableName}`;
		const results = await this.executeQuery(query);
		return results;
	}

	async findById(id) {
		const query = `SELECT * FROM ${this.tableName} WHERE id = ?`;
		const results = await this.executeQuery(query, [id]);
		return results[0];
	}

	async findOneByField(field, value) {
		const query = `SELECT * FROM ${this.tableName} WHERE ${field} = ? LIMIT 1`;
		const results = await this.executeQuery(query, [value]);
		return results[0];
	}

	async findMany(field, value) {
		const query = `SELECT * FROM ${this.tableName} WHERE ${field} = ${value}`;
		const results = await this.executeQuery(query, [value]);
		return results;
	}

	async create(data) {
		const query = `INSERT INTO ${this.tableName} SET ?`;
		console.log("Create query:", query, data);
		const result = await this.executeQuery(query, data);
		console.log("Create result:", result);
		return result.insertId;
	}

	async addNew(data) {
		const keys = Object.keys(data);
		const values = Object.values(data);
		const columns = keys.join(", ");
		const placeholders = keys.map(() => "?").join(", ");
		const query = `INSERT INTO ${this.tableName} (${columns}) VALUES (${placeholders})`;
		console.log(query, values);
		const result = await this.executeQuery(query, values);
		return result.insertId;
	}

	async update(id, data) {
		data.image = data.image || "";
		const query = `UPDATE ${this.tableName} SET ? WHERE id = ?`;
		const result = await this.executeQuery(query, [data, id]);
		return result.affectedRows;
	}

	async delete(id) {
		const query = `DELETE FROM ${this.tableName} WHERE id = ?`;
		const result = await this.executeQuery(query, [id]);
		return result.affectedRows;
	}
}

export default BaseSQLModel;
