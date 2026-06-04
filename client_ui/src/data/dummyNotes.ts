export type Note = {
    id: number;
    title: string;
    content: string;
    createdAt: string | null;
    updatedAt: string | null;
};

export const DUMMY_NOTES: Note[] = [
    {
        id: 1,
        title: 'Meeting Notes',
        content: 'Discussed project milestones for Q3. Action items: update the roadmap, schedule follow-up with design team, and review API contracts.',
        createdAt: '2026-05-20T09:15:00.000Z',
        updatedAt: '2026-05-20T09:15:00.000Z',
    },
    {
        id: 2,
        title: 'Shopping List',
        content: 'Milk, eggs, bread, butter, coffee, orange juice, pasta, tomato sauce, chicken breast, spinach.',
        createdAt: '2026-05-22T14:30:00.000Z',
        updatedAt: '2026-05-22T14:30:00.000Z',
    },
    {
        id: 3,
        title: 'Book Recommendations',
        content: 'Clean Code by Robert C. Martin, The Pragmatic Programmer by Hunt & Thomas, Designing Data-Intensive Applications by Martin Kleppmann.',
        createdAt: '2026-05-23T18:00:00.000Z',
        updatedAt: '2026-05-24T10:00:00.000Z',
    },
    {
        id: 4,
        title: 'Project Ideas',
        content: 'Build a habit tracker with streak counters. Create a local-first note app with sync. Experiment with a CLI tool for managing daily tasks.',
        createdAt: '2026-05-25T08:45:00.000Z',
        updatedAt: '2026-05-25T08:45:00.000Z',
    },
    {
        id: 5,
        title: 'Workout Plan',
        content: 'Monday: chest & triceps. Wednesday: back & biceps. Friday: legs & shoulders. Saturday: cardio 30 min. Rest on Sunday.',
        createdAt: '2026-05-26T07:00:00.000Z',
        updatedAt: '2026-05-27T07:00:00.000Z',
    },
];
