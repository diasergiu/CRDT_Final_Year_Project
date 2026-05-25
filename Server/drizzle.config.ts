import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    dialect: 'sqlite',
    schema: './DB/Schema.ts',
    out: './DB/migrations',
    dbCredentials: {
        url: './DB/local.db',
    },
});
