import { Request, Response } from 'express';
import * as notesService from '../../Services/NotesServices';

export async function getAllNotes(req: Request, res: Response) {
    const notes = await notesService.getAllNotes();
    res.json(notes);
}

export async function getNotesByUser(req: Request, res: Response) {
    const userId = Number(req.params.userId);
    const notes = await notesService.getAllNotesById(userId);
    res.json(notes);
}

export async function createNote(req: Request, res: Response) {
    const { title, content } = req.body;

    if (!title || !content) {
        res.status(400).json({ message: 'title and content are required' });
        return;
    }

    await notesService.createNote({ title, content });
    res.status(201).json({ message: 'Note created' });
}

export async function deleteNote(req: Request, res: Response) {
    const noteId = Number(req.params.noteId);
    await notesService.deleteNote(noteId);
    res.status(204).send();
}
