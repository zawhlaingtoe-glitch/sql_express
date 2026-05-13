const db = require("../config/database");



class Post {
    static async findAll(limit = 5, offset = 0) {
        try {
            const [rows] = await db.query(
                // Changed "JOIN" to "LEFT JOIN" below
                "SELECT posts.*, users.name AS author FROM posts LEFT JOIN users ON posts.user_id = users.id ORDER BY posts.id DESC LIMIT ? OFFSET ?", [limit, offset]
            );
            return rows;
        } catch (error) {
            console.error("Error fetching posts:", error);
            throw error;
        }
    }

    static async create(userId, title, content, photo) {
        const currentTime = new Date();
        try {
            const [result] = await db.query(
                "INSERT INTO posts (user_id, title, content, photo, create_time) VALUES (?, ?, ?, ?, ?)", [userId, title, content, photo, currentTime]
            );

            console.log("Post created with ID:", result.insertId);
            return result.insertId;
        } catch (error) {
            console.error("Error creating post:", error);
            throw error;
        }
    }

    static async findById(id) {
        try {
            const [rows] = await db.query(
                "SELECT posts.*, users.name AS author FROM posts JOIN users ON posts.user_id = users.id WHERE posts.id = ?", [id]
            );

            console.log("Row fetched:", rows[0]);
            return rows[0];
        } catch (error) {
            console.error("Error finding post by ID: ", error);
            throw error;
        }
    }

    static async update(id, title, content, photo, user_id) {
        try {
            await db.query(
                "UPDATE posts SET title = ?, content = ?, photo = ?, user_id = ? WHERE id = ?", [title, content, photo, user_id, id]
            );
        } catch (error) {
            console.error("Error updating post: ", error);
            throw error;
        }
    }

    static async delete(id) {
        try {
            await db.query("DELETE FROM posts WHERE id = ?", [id]);
        } catch (error) {
            console.error("Error deleting post:", error);
            throw error;
        }
    }
}


module.exports = Post;