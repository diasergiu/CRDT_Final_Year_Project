import express from 'express';
import cors from 'cors';
import * as notesController from './DB/ContextFolder/NodeController';

const app = express();

app.use(cors());
app.use(express.json());

// Notes routes
app.get('/notes', notesController.getAllNotes);
app.get('/notes/user/:userId', notesController.getNotesByUser);
app.post('/notes', notesController.createNote);
app.delete('/notes/:noteId', notesController.deleteNote);
app.put('/notes/:noteId', notesController.updateNote);

export default app;

// Only start the server if this file is run directly
if (require.main === module) {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}
