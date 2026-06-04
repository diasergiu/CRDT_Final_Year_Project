import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, TextInput, Alert, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import type { Note } from '@/data/dummyNotes';
import { updateNote, deleteNote } from '@/data/api';

type Props = Note & { onDeleted?: (id: number) => void };

export default function NotePageDisplay({ onDeleted, ...note }: Props) {
    const router = useRouter();
    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);

    async function handleSave() {
        try {
            await updateNote(note.id, title, content);
        } catch {
            Alert.alert('Error', 'Failed to save note.');
        }
    }

    async function handleDelete() {
        if (Platform.OS === 'web') {
            if (window.confirm('Are you sure you want to delete this note?')) {
                try {
                    await deleteNote(note.id);
                    onDeleted?.(note.id);
                } catch {
                    Alert.alert('Error', 'Failed to delete note.');
                }
            }
        } else {
            Alert.alert('Delete', 'Are you sure you want to delete this note?', [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete', style: 'destructive', onPress: async () => {
                        try {
                            await deleteNote(note.id);
                            onDeleted?.(note.id);
                        } catch {
                            Alert.alert('Error', 'Failed to delete note.');
                        }
                    }
                },
            ]);
        }
    }

    return (
        <View style={styles.card}>
            <TextInput style={styles.title} value={title} onChangeText={setTitle} />
            <TextInput style={styles.content} value={content} onChangeText={setContent} multiline />
            <View style={styles.actions}>
                <Pressable onPress={handleDelete}>
                    <Text style={styles.deleteLink}>Delete</Text>
                </Pressable>
                <Pressable onPress={handleSave}>
                    <Text style={styles.saveLink}>Save</Text>
                </Pressable>
                <Pressable onPress={() => router.push({ pathname: '/note/[id]', params: { id: note.id } })}>
                    <Text style={styles.openLink}>Open →</Text>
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
        backgroundColor: '#f0f0f3',
        gap: 8,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
    },
    content: {
        fontSize: 14,
        color: '#60646c',
    },
    openLink: {
        fontSize: 13,
        color: '#0a7ea4',
        alignSelf: 'flex-end',
    },
    deleteLink: {
        fontSize: 13,
        color: '#e63946',
    },
    saveLink: {
        fontSize: 13,
        color: '#2a9d5c',
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
});