import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, 'Database.env') });

const client = createClient({ url: process.env.DB_FILE_NAME! });
export const db = drizzle(client);

async function testConnection() {
    try {
        const result = await client.execute('SELECT 1');
        console.log('DB connection successful:', result);
    } catch (error) {
        console.error('DB connection failed:', error);
    }
}

testConnection();
