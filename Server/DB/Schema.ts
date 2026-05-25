import * as p from "drizzle-orm/sqlite-core";
import { InferInsertModel, InferSelectModel, sql } from "drizzle-orm";

export const User = p.sqliteTable("users", {
    userId: p.integer().primaryKey(),
    username: p.text().notNull(),
    password: p.text().notNull(),
});


export const Device = p.sqliteTable("devices", {
    id: p.integer().primaryKey(),
    brand: p.text().notNull(),
    userId: p.integer().notNull().references(() => User.userId, { onDelete: "cascade" }),
    createdAt: p.text().default(sql`(CURRENT_TIMESTAMP)`),
    updatedAt: p.text().default(sql`(CURRENT_TIMESTAMP)`).$onUpdate(() => new Date().toISOString()),
});

export const notes = p.sqliteTable("notes", {
    id: p.integer().primaryKey(),
    title: p.text().notNull(),
    content: p.text().notNull(),
    createdAt: p.text().default(sql`(CURRENT_TIMESTAMP)`),
    updatedAt: p.text().default(sql`(CURRENT_TIMESTAMP)`).$onUpdate(() => new Date().toISOString()),
});

export const user_note = p.sqliteTable("user_note", {
    userId: p.integer().notNull().references(() => User.userId, { onDelete: "cascade" }),
    noteId: p.integer().notNull().references(() => notes.id, { onDelete: "cascade" }),
});

export const caracterInNote = p.sqliteTable("caracter_in_note", {
    characterId: p.integer().primaryKey(),
    noteId: p.integer().notNull().references(() => notes.id, { onDelete: "cascade" }),
    caracter: p.text().notNull(),
});

export type InsertUser = typeof User.$inferInsert;
export type SelectUser = typeof User.$inferSelect;

export type InsertDevice = typeof Device.$inferInsert;
export type SelectDevice = typeof Device.$inferSelect;

export type InsertNote = typeof notes.$inferInsert;
export type SelectNote = typeof notes.$inferSelect;
export type Note = InferSelectModel<typeof notes>;        // for SELECT results
export type NewNote = InferInsertModel<typeof notes>;     // for INSERT input

export type InsertCaracterInNote = typeof caracterInNote.$inferInsert;
export type SelectCaracterInNote = typeof caracterInNote.$inferSelect;
