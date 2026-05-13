const db = require("../config/database");
const bcrypt = require('bcrypt');

class User {
    static async findAll() {
        try {
            const [users] = await db.query("SELECT * FROM USERS")
            return users;
        } catch (error) {
            console.error("Error fetching users: ", error);
            throw error;
        }
    }

    static async findByEmail(email) {
        try {
            const [users] = await db.query("SELECT * FROM USERS WHERE email = ?", [email]);
            return users[0];
        } catch (error) {
            console.error("Error finding user by email: ", error);
            throw error;
        }   
    }

    static async findById(id) {
        try {
            const [users] = await db.query("SELECT * FROM USERS WHERE id = ?", [id]);
            return users[0];
        } catch (error) {
            console.error("Error finding user by id: ", error);
            throw error;
        }
    }
    static async create(name, email, password) {
        try {
            let oldUser = await User.findByEmail(email);
            if (oldUser) {
                throw new Error("User already exist")
            }
            const hashedPassword = await bcrypt.hash(password, 10);
            const [result] = await db.query(
                "INSERT INTO USERS (name, email, password, create_time) VALUES (?, ?, ?, NOW())", [name, email, hashedPassword]
            );
            return result.insertId;
        } catch (error) {
            console.error("Error creating user: ", error);
            throw error;
        }
    }


    static async delete(id) {
        try {
            await db.query("DELETE FROM USERS WHERE id = ?", [id])
        } catch (error) {
            console.error("Error deleting user: ", error);
            throw error;
        }
    }

    static async update(id, name, email) {
        try {
            await db.query("UPDATE USERS SET name = ?, email = ? WHERE id = ?", [name, email, id])
        } catch (error) {
            console.error("Error updating user: ", error);
            throw error
        }
    }
}


module.exports = User;