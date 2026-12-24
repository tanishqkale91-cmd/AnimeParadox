import { Pool } from "pg";

import { configDotenv } from "dotenv";

configDotenv({path:"../.env"});

export const pool = new Pool({
    user:process.env.POSTGRES_USER,
    password:process.env.POSTGRES_PASSWORD,
    host:"localhost",
    port:Number(process.env.POSTGRES_PORT),
    database:process.env.POSTGRES_DB,
    max:10,
    idleTimeoutMillis:30000,
    connectionTimeoutMillis:5000,
});

export const connectDB = async (): Promise<void> => {
    try {
        const client = await pool.connect();
        console.log("PostgreSQL connected Successfully"); // acquires the available connection

        client.release();
    } catch (error) {
        console.log("Postgres Connection falied",error)
        throw error;
    }
}