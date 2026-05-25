import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import request from 'supertest';
import app from '../index';

// Mock the DB so E2E tests don't touch the real database
vi.mock('../DB/DB', () => ({
    db: {
        select: vi.fn(),
        insert: vi.fn(),
        delete: vi.fn(),
    },
}));

import { db } from '../DB/DB';

const mockNotes = [
    { id: 1, title: 'First Note', content: 'Content A', createdAt: null, updatedAt: null },
    { id: 2, title: 'Second Note', content: 'Content B', createdAt: null, updatedAt: null },
];

beforeAll(() => {
    vi.clearAllMocks();
});

afterAll(() => {
    vi.restoreAllMocks();
});

// ─── GET /notes ───────────────────────────────────────────────────────────────

describe('GET /notes', () => {
    it('returns 200 with all notes', async () => {
        (db.select as any).mockReturnValue({
            from: vi.fn().mockResolvedValue(mockNotes),
        });

        const res = await request(app).get('/notes');

        expect(res.status).toBe(200);
        expect(res.body).toHaveLength(2);
        expect(res.body[0].title).toBe('First Note');
    });

    it('returns 200 with empty array when no notes exist', async () => {
        (db.select as any).mockReturnValue({
            from: vi.fn().mockResolvedValue([]),
        });

        const res = await request(app).get('/notes');

        expect(res.status).toBe(200);
        expect(res.body).toEqual([]);
    });
});

// ─── GET /notes/user/:userId ──────────────────────────────────────────────────

describe('GET /notes/user/:userId', () => {
    it('returns 200 with notes for a user', async () => {
        (db.select as any).mockReturnValue({
            from: vi.fn().mockReturnValue({
                innerJoin: vi.fn().mockReturnValue({
                    where: vi.fn().mockResolvedValue([mockNotes[0]]),
                }),
            }),
        });

        const res = await request(app).get('/notes/user/1');

        expect(res.status).toBe(200);
        expect(res.body).toHaveLength(1);
        expect(res.body[0].id).toBe(1);
    });
});

// ─── POST /notes ──────────────────────────────────────────────────────────────

describe('POST /notes', () => {
    it('returns 201 when note is created', async () => {
        (db.insert as any).mockReturnValue({
            values: vi.fn().mockResolvedValue(undefined),
        });

        const res = await request(app)
            .post('/notes')
            .send({ title: 'New Note', content: 'Hello World' });

        expect(res.status).toBe(201);
        expect(res.body.message).toBe('Note created');
    });

    it('returns 400 when title is missing', async () => {
        const res = await request(app)
            .post('/notes')
            .send({ content: 'Missing title' });

        expect(res.status).toBe(400);
    });
});

// ─── DELETE /notes/:noteId ────────────────────────────────────────────────────

describe('DELETE /notes/:noteId', () => {
    it('returns 204 when note is deleted', async () => {
        (db.delete as any).mockReturnValue({
            where: vi.fn().mockResolvedValue(undefined),
        });

        const res = await request(app).delete('/notes/1');

        expect(res.status).toBe(204);
    });
});
