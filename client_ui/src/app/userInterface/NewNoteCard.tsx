import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, TextInput, Alert } from 'react-native';
import { NoteDTO, createNote } from '@/data/api';

type Props = {
    onCreated: (note: NoteDTO) => void;
    onDiscard: () => void;
};

export default function NewNoteCard({ onCreated, onDiscard }: Props) {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [saving, setSaving] = useState(false);

    async function handleCreate() {
        if (!title.trim() || !content.trim()) {
            Alert.alert('Validation', 'Title and content are required.');
            return;
        }
        setSaving(true);
        try {
            const note = await createNote(title.trim(), content.trim());
            onCreated(note);
        } catch {
            Alert.alert('Error', 'Failed to create note.');
        } finally {
            setSaving(false);
        }
    }

    return (
        <View style={styles.card}>
            <TextInput
                style={styles.title}
                value={title}
                onChangeText={setTitle}
                placeholder="Title"
            />
            <TextInput
                style={styles.content}
                value={content}
                onChangeText={setContent}
                placeholder="Content"
                multiline
            />
            <View style={styles.actions}>
                <Pressable onPress={onDiscard}>
                    <Text style={styles.discardLink}>Discard</Text>
                </Pressable>
                <Pressable style={styles.createButton} onPress={handleCreate} disabled={saving}>
                    <Text style={styles.createButtonText}>{saving ? 'Saving…' : 'Create'}</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 16,
        marginVertical: 8,
        marginHorizontal: 16,
        borderRadius: 8,
        backgroundColor: '#e8f5e9',
        gap: 8,
        borderWidth: 1,
        borderColor: '#2a9d5c',
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
    },
    content: {
        fontSize: 14,
        color: '#333',
        minHeight: 60,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    discardLink: {
        fontSize: 13,
        color: '#999',
    },
    createButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 6,
        backgroundColor: '#2a9d5c',
    },
    createButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 13,
    },
});
