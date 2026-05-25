import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('../DB/DB', () => ({
    db: {
        select: vi.fn(),
        insert: vi.fn(),
        delete: vi.fn(),
    },
}));

import { getAllNotes, getAllNotesById, createNote, deleteNote } from '../Services/NotesServices';
import { db } from '../DB/DB';

const mockNotes = [
    { id: 1, title: 'First Note', content: 'Content A', createdAt: null, updatedAt: null },
    { id: 2, title: 'Second Note', content: 'Content B', createdAt: null, updatedAt: null },
];

beforeEach(() => {
    vi.clearAllMocks();
});

// ─── getAllNotes ───────────────────────────────────────────────────────────────

describe('getAllNotes', () => {
    it('returns all notes from the database', async () => {
        (db.select as any).mockReturnValue({
            from: vi.fn().mockResolvedValue(mockNotes),
        });

        const result = await getAllNotes();

        expect(result).toEqual(mockNotes);
        expect(result).toHaveLength(2);
    });

    it('returns an empty array when there are no notes', async () => {
        (db.select as any).mockReturnValue({
            from: vi.fn().mockResolvedValue([]),
        });

        const result = await getAllNotes();

        expect(result).toEqual([]);
    });
});

// ─── getAllNotesById ───────────────────────────────────────────────────────────

describe('getAllNotesById', () => {
    it('returns notes belonging to the given user', async () => {
        const userNotes = [mockNotes[0]];

        (db.select as any).mockReturnValue({
            from: vi.fn().mockReturnValue({
                innerJoin: vi.fn().mockReturnValue({
                    where: vi.fn().mockResolvedValue(userNotes),
                }),
            }),
        });

        const result = await getAllNotesById(1);

        expect(result).toEqual(userNotes);
        expect(result[0].id).toBe(1);
    });

    it('returns empty array when user has no notes', async () => {
        (db.select as any).mockReturnValue({
            from: vi.fn().mockReturnValue({
                innerJoin: vi.fn().mockReturnValue({
                    where: vi.fn().mockResolvedValue([]),
                }),
            }),
        });

        const result = await getAllNotesById(99);

        expect(result).toEqual([]);
    });
});

// ─── createNote ───────────────────────────────────────────────────────────────

describe('createNote', () => {
    it('inserts a note successfully', async () => {
        (db.insert as any).mockReturnValue({
            values: vi.fn().mockResolvedValue(undefined),
        });

        await expect(
            createNote({ title: 'New Note', content: 'Hello World' })
        ).resolves.not.toThrow();

        expect(db.insert).toHaveBeenCalledOnce();
    });

    it('throws if the insert fails', async () => {
        (db.insert as any).mockReturnValue({
            values: vi.fn().mockRejectedValue(new Error('DB error')),
        });

        await expect(
            createNote({ title: 'Bad Note', content: 'Will fail' })
        ).rejects.toThrow('DB error');
    });
});

// ─── deleteNote ───────────────────────────────────────────────────────────────

describe('deleteNote', () => {
    it('deletes a note by id successfully', async () => {
        (db.delete as any).mockReturnValue({
            where: vi.fn().mockResolvedValue(undefined),
        });

        await expect(deleteNote(1)).resolves.not.toThrow();

        expect(db.delete).toHaveBeenCalledOnce();
    });

    it('throws if the delete fails', async () => {
        (db.delete as any).mockReturnValue({
            where: vi.fn().mockRejectedValue(new Error('Delete failed')),
        });

        await expect(deleteNote(1)).rejects.toThrow('Delete failed');
    });
});
