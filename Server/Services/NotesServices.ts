import { db } from '../DB/DB';
import { notes, user_note } from '../DB/Schema';
import type { SelectNote, InsertNote } from '../DB/Schema';
import { eq } from 'drizzle-orm';

export async function getAllNotes(): Promise<SelectNote[]> {
    const notesReturned = await db.select().from(notes);
    return notesReturned;
}


export async function getAllNotesById(userId: number): Promise<SelectNote[]> {
    const notesReturned = await db
        .select({ 
            id: notes.id,
            title: notes.title,
            content: notes.content,
            createdAt: notes.createdAt,
            updatedAt: notes.updatedAt,
        })
        .from(user_note)
        .innerJoin(notes, eq(user_note.noteId, notes.id))
        .where(eq(user_note.userId, userId));
    return notesReturned;
}


export async function createNote(note: InsertNote): Promise<SelectNote> {
    const result = await db.insert(notes).values(note).returning();
    return result[0];
}

export async function deleteNote(noteId: number): Promise<void> {
    await db.delete(notes).where(eq(notes.id, noteId));
}

export async function updateNote(noteId: number, title: string, content: string): Promise<void> {
    await db.update(notes).set({ title, content }).where(eq(notes.id, noteId));
}