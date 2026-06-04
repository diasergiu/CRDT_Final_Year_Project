import { Platform } from 'react-native';

// On Android emulator, localhost on the host machine is reachable via 10.0.2.2
// On iOS simulator and web, localhost works directly
export const API_BASE_URL = 
    Platform.OS === 'android'
        ? 'http://10.0.2.2:5000'
        : 'http://localhost:5000';

export type NoteDTO = {
    id: number;
    title: string;
    content: string;
    createdAt: string | null;
    updatedAt: string | null;
};

export async function fetchAllNotes(): Promise<NoteDTO[]> {
    const response = await fetch(`${API_BASE_URL}/notes`);
    if (!response.ok) {
        throw new Error(`Failed to fetch notes: ${response.status}`);
    }
    return response.json();
}

export async function deleteNote(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/notes/${id}`, { method: 'DELETE' });
    if (!response.ok) {
        throw new Error(`Failed to delete note: ${response.status}`);
    }
}

export async function createNote(title: string, content: string): Promise<NoteDTO> {
    const response = await fetch(`${API_BASE_URL}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
    });
    if (!response.ok) {
        throw new Error(`Failed to create note: ${response.status}`);
    }
    return response.json();
}

export async function updateNote(id: number, title: string, content: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
    });
    if (!response.ok) {
        throw new Error(`Failed to update note: ${response.status}`);
    }
}
