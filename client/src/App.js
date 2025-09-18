import "./App.css";

import { useEffect, useState } from "react";

function App() {
	const [form, setForm] = useState({
		name: "",
		slug: "",
		image: null,
		body: "",
	});
	const [editId, setEditId] = useState(null);

	const handleChange = (e) => {
		const { name, value, files } = e.target;
		setForm((prev) => ({
			...prev,
			[name]: name === "image" ? files[0] : value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		const url = editId
			? `http://localhost:3000/article/edit/${editId}`
			: "http://localhost:3000/article";
		const method = editId ? "PUT" : "POST";

		fetch(url, {
			method,
			body: JSON.stringify(form),
			headers: {
				"Content-Type": "application/json",
			},
		})
			.then((response) => response.json())
			.then((data) => {
				alert(editId ? "Article updated!" : "Article uploaded successfully!");
				setForm({
					name: "",
					slug: "",
					image: null,
					body: "",
				});
				setEditId(null);
				getAllArticles();
			})
			.catch((error) => {
				console.error("Error:", error);
				alert("Failed to upload/update article.");
			});
	};

	const [articles, setArticles] = useState([]);

	const getAllArticles = () => {
		fetch("http://localhost:3000/get-articles")
			.then((response) => response.json())
			.then((data) => {
				setArticles(data);
				console.log("Fetched articles:", data);
			})
			.catch((error) => {
				console.error("Error fetching articles:", error);
			});
	};

	useEffect(() => {
		getAllArticles();
	}, []);

	const handleEdit = (article) => {
		setForm({
			name: article.name,
			slug: article.slug,
			image: article.image || null,
			body: article.body,
		});
		setEditId(article.id);
	};

	const handleDelete = (id) => {
		if (window.confirm("Are you sure you want to delete this article?")) {
			fetch(`http://localhost:3000/article/${id}`, {
				method: "DELETE",
			})
				.then((response) => response.json())
				.then((data) => {
					alert("Article deleted!");
					getAllArticles();
				})
				.catch((error) => {
					console.error("Error deleting article:", error);
					alert("Failed to delete article.");
				});
		}
	};

	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [role, setRole] = useState(null);

	const isAdmin = () => {
		return role === "admin";
	};

	return (
		<>
			<div
				style={{
					padding: "2rem",
					background: "#f5f5f5",
					display: "flex",
					justifyContent: "center",
				}}
			>
				<div style={{ display: "flex", gap: "2rem", flexDirection: "row" }}>
					{isAuthenticated && isAdmin() ? (
						<div
							style={{
								minHeight: "100vh",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								background: "#f5f5f5",
							}}
						>
							<form
								onSubmit={handleSubmit}
								style={{
									background: "#fff",
									padding: "2rem",
									borderRadius: "8px",
									boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
									minWidth: "320px",
									justifyContent: "center",
								}}
							>
								<h2 style={{ textAlign: "center", marginBottom: "1rem" }}>
									{editId ? "Edit Article" : "Upload New Article"}
								</h2>
								<div style={{ marginBottom: "1rem" }}>
									<label>Name:</label>
									<input
										type='text'
										name='name'
										value={form.name}
										onChange={handleChange}
										required
										style={{
											width: "100%",
											padding: "0.5rem",
											marginTop: "0.25rem",
										}}
									/>
								</div>
								<div style={{ marginBottom: "1rem" }}>
									<label>Slug:</label>
									<input
										type='text'
										name='slug'
										value={form.slug}
										onChange={handleChange}
										required
										style={{
											width: "100%",
											padding: "0.5rem",
											marginTop: "0.25rem",
										}}
									/>
								</div>
								<div style={{ marginBottom: "1rem" }}>
									<label>Content:</label>
									<textarea
										name='body'
										value={form.body}
										onChange={handleChange}
										required
										rows={5}
										style={{
											width: "100%",
											padding: "0.5rem",
											marginTop: "0.25rem",
										}}
									/>
								</div>
								<button
									type='submit'
									style={{
										width: "100%",
										padding: "0.75rem",
										background: "#1976d2",
										color: "#fff",
										border: "none",
										borderRadius: "4px",
										fontWeight: "bold",
										cursor: "pointer",
									}}
								>
									{editId ? "Update" : "Submit"}
								</button>
							</form>
						</div>
					) : null}
					<form
						onSubmit={async (e) => {
							e.preventDefault();
							const formData = new FormData(e.target);
							const data = Object.fromEntries(formData.entries());
							try {
								const res = await fetch("http://localhost:3000/user/register", {
									method: "POST",
									headers: { "Content-Type": "application/json" },
									body: JSON.stringify(data),
								});
								const result = await res.json();
								alert(result.message || "Registered!");
							} catch (err) {
								alert("Registration failed " + err);
							}
						}}
						style={{
							background: "#fff",
							padding: "1rem",
							borderRadius: "8px",
							boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
							maxWidth: "320px",
							marginBottom: "2rem",
						}}
					>
						<div style={{ marginBottom: "1rem" }}>
							<label>Username:</label>
							<input
								type='text'
								name='username'
								required
								style={{
									width: "100%",
									padding: "0.5rem",
									marginTop: "0.25rem",
								}}
							/>
						</div>
						<div style={{ marginBottom: "1rem" }}>
							<label>Password:</label>
							<input
								type='password'
								name='password'
								required
								style={{
									width: "100%",
									padding: "0.5rem",
									marginTop: "0.25rem",
								}}
							/>
						</div>
						<button
							type='submit'
							style={{
								width: "100%",
								padding: "0.75rem",
								background: "#388e3c",
								color: "#fff",
								border: "none",
								borderRadius: "4px",
								fontWeight: "bold",
								cursor: "pointer",
							}}
						>
							Register
						</button>
					</form>

					<form
						onSubmit={async (e) => {
							e.preventDefault();
							const formData = new FormData(e.target);
							const data = Object.fromEntries(formData.entries());
							try {
								const res = await fetch("http://localhost:3000/user/login", {
									method: "POST",
									headers: { "Content-Type": "application/json" },
									body: JSON.stringify(data),
								});
								const result = await res.json();
								if (result.success) {
									alert("Login successful!");
									setIsAuthenticated(true);
									setRole(result.role);
								} else {
									alert(result.message || "Login failed");
								}
							} catch (err) {
								alert("Login failed");
							}
						}}
						style={{
							background: "#fff",
							padding: "1rem",
							borderRadius: "8px",
							boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
							maxWidth: "320px",
						}}
					>
						<div style={{ marginBottom: "1rem" }}>
							<label>Username:</label>
							<input
								type='text'
								name='username'
								required
								style={{
									width: "100%",
									padding: "0.5rem",
									marginTop: "0.25rem",
								}}
							/>
						</div>
						<div style={{ marginBottom: "1rem" }}>
							<label>Password:</label>
							<input
								type='password'
								name='password'
								required
								style={{
									width: "100%",
									padding: "0.5rem",
									marginTop: "0.25rem",
								}}
							/>
						</div>
						<button
							type='submit'
							style={{
								width: "100%",
								padding: "0.75rem",
								background: "#1976d2",
								color: "#fff",
								border: "none",
								borderRadius: "4px",
								fontWeight: "bold",
								cursor: "pointer",
							}}
						>
							Login
						</button>
					</form>

					{isAuthenticated}

					{isAuthenticated && (
						<button
							onClick={async () => {
								try {
									const res = await fetch("http://localhost:3000/user/logout", {
										method: "POST",
									});
									const result = await res.json();
									alert(result.message || "Logged out");
									setIsAuthenticated(false);
								} catch (err) {
									alert("Logout failed");
								}
							}}
							style={{
								marginTop: "1rem",
								padding: "0.75rem",
								background: "#d32f2f",
								color: "#fff",
								border: "none",
								borderRadius: "4px",
								fontWeight: "bold",
								cursor: "pointer",
							}}
						>
							Logout
						</button>
					)}
				</div>
			</div>

			<div style={{ padding: "2rem" }}>
				<h1 style={{ textAlign: "center" }}>Articles</h1>
				<ul style={{ listStyle: "none", padding: 0 }}>
					{articles.map((article) => (
						<li
							key={article.id}
							style={{
								background: "#fff",
								marginBottom: "1rem",
								padding: "1rem",
								borderRadius: "6px",
								boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
							}}
						>
							<div
								style={{
									fontSize: "0.8rem",
									color: "#555",
									marginBottom: "0.5rem",
									display: "flex",
									justifyContent: "space-between",
								}}
							>
								<h3>{article.name}</h3>
								<p style={{ display: "flex", gap: "1rem" }}>
									<strong>Slug:</strong> {article.slug}
									<em>
										Published on:{" "}
										{new Date(article.published).toLocaleDateString()}
									</em>
								</p>
							</div>

							<div style={{ display: "flex", gap: "1rem" }}>
								<div style={{ width: "50%", padding: "20px" }}>
									{article.image && (
										<img
											src={article.image}
											alt={article.name}
											style={{
												maxWidth: "100%",
												marginTop: "0.5rem",
												borderRadius: "8px",
											}}
										/>
									)}
								</div>

								<div style={{ width: "50%", padding: "20px" }}>
									<div dangerouslySetInnerHTML={{ __html: article.body }} />
								</div>
							</div>

							{isAdmin() && (
								<>
									<button
										style={{
											marginTop: "0.5rem",
											padding: "0.5rem 1rem",
											background: "#ffa726",
											color: "#fff",
											border: "none",
											borderRadius: "4px",
											cursor: "pointer",
										}}
										onClick={() => handleEdit(article)}
									>
										Muuda
									</button>

									<button
										style={{
											marginTop: "0.5rem",
											marginLeft: "0.5rem",
											padding: "0.5rem 1rem",
											background: "#e53935",
											color: "#fff",
											border: "none",
											borderRadius: "4px",
											cursor: "pointer",
										}}
										onClick={() => handleDelete(article.id)}
									>
										Kustuta
									</button>
								</>
							)}
						</li>
					))}
				</ul>
			</div>
		</>
	);
}

export default App;
