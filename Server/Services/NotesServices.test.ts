import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock the DB module before importing the service
vi.mock('../DB/DB', () => ({
    db: {
        select: vi.fn(),
        insert: vi.fn(),
    },
}));

import { getAllNotes, getAllNotesById, createNote } from './NotesServices';
import { db } from '../DB/DB';

const mockNotes = [
    { id: 1, title: 'Note 1', content: 'Content 1', createdAt: null, updatedAt: null },
    { id: 2, title: 'Note 2', content: 'Content 2', createdAt: null, updatedAt: null },
];

beforeEach(() => {
    vi.clearAllMocks();
});

describe('getAllNotes', () => {
    it('should return all notes', async () => {
        (db.select as any).mockReturnValue({
            from: vi.fn().mockResolvedValue(mockNotes),
        });

        const result = await getAllNotes();

        expect(result).toEqual(mockNotes);
        expect(db.select).toHaveBeenCalledOnce();
    });
});

describe('getAllNotesById', () => {
    it('should return notes for a specific user', async () => {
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
    });

    it('should return empty array if user has no notes', async () => {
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

describe('createNote', () => {
    it('should insert a note without throwing', async () => {
        (db.insert as any).mockReturnValue({
            values: vi.fn().mockResolvedValue(undefined),
        });

        await expect(
            createNote({ title: 'New Note', content: 'Hello' })
        ).resolves.not.toThrow();
    });
});
