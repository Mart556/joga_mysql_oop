import express from "express";
import session from "express-session";
import dotenv from "dotenv";
import pool from "./utils/db.js";
import path from "path";
import { fileURLToPath } from "url";

import cors from "cors";

dotenv.config();

const app = express();
app.use(express.json());

app.use(
	session({
		secret: "your_secret_key",
		resave: false,
		saveUninitialized: true,
		cookie: { secure: false }, // Set to true if using HTTPS
	})
);

app.use(express.urlencoded({ extended: true }));
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "client", "build")));

app.get("/", (req, res) => {
	res.sendFile(path.join(__dirname, "client", "build", "index.html"));
});

app.use(cors());

app.get("/", async (req, res) => {
	try {
		// Test MySQL connection
		const one = await pool.query("SELECT 1");
		res.send("MySQL connection successful ");
	} catch (err) {
		console.error(err);
		res.status(500).send("MySQL connection failed");
	}
});

import articleRouter from "./routers/articles.js";
import authorRouter from "./routers/authors.js";
import userRouter from "./routers/user.js";

app.use("/user", userRouter);
app.use("/", articleRouter);
app.use("/", authorRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
	console.log(`Server is running on http://localhost:${PORT}`);

	(async () => {
		try {
			const [rows] = await pool.query("SELECT 1 AS ok");
			console.log("MySQL connection verified:", rows);
		} catch (err) {
			console.error("MySQL connection failed on startup:", err);
			process.exit(1);
		}
	})();
});
