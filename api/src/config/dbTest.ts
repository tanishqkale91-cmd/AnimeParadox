import { pool } from "./db.js";

const testConnection = async() => {
    try {
        const result = await pool.query("SELECT NOW()");

        console.log("Database Query Successful")
        console.log("Current database time:", result.rows[0].now);
    } catch (error) {
        console.log("Databse query failed:",error)
    }finally{
        await pool.end()
    }
}
testConnection()