import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView, TextInput, Alert } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { DUMMY_NOTES } from '@/data/dummyNotes';
import { updateNote } from '@/data/api';

export default function NoteDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const note = DUMMY_NOTES.find(n => n.id === Number(id));

    if (!note) {
        return (
            <View style={styles.container}>
                <Text>Note not found.</Text>
            </View>
        );
    }
    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);

    async function handleSave() {
        try {
            await updateNote(note.id, title, content);
            Alert.alert('Saved', 'Note updated successfully.');
        } catch {
            Alert.alert('Error', 'Failed to save note.');
        }
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <TextInput style={styles.title} value={title} onChangeText={setTitle} />
            <Text style={styles.meta}>
                {note.updatedAt ? `Updated ${new Date(note.updatedAt).toLocaleDateString()}` : ''}
            </Text>
            <TextInput style={styles.content} value={content} onChangeText={setContent} multiline />
            <Pressable style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Save</Text>
            </Pressable>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        gap: 12,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
    },
    meta: {
        fontSize: 12,
        color: '#60646c',
    },
    content: {
        fontSize: 16,
        lineHeight: 24,
    },
    saveButton: {
        marginTop: 8,
        paddingVertical: 12,
        borderRadius: 8,
        backgroundColor: '#2a9d5c',
        alignItems: 'center',
    },
    saveButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 15,
    },
});
