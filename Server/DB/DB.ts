import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, 'Database.env') });

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

export const db = drizzle(pool);

async function testConnection() {
    try {
        const result = await pool.query('SELECT 1');
        console.log('DB connection successful:', result);
    } catch (error) {
        console.error('DB connection failed:', error);
    }
}

testConnection();
