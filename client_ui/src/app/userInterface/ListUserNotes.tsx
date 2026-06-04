import React, { useState, useEffect } from 'react';
import { FlatList, ActivityIndicator, Text, View, Pressable, StyleSheet } from 'react-native';
import NotePageDisplay from './NotePageDisplay';
import NewNoteCard from './NewNoteCard';
import { fetchAllNotes, NoteDTO } from '@/data/api';

export default function ListUserNotes() {
    const [notes, setNotes] = useState<NoteDTO[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showNewCard, setShowNewCard] = useState(false);

    useEffect(() => {
        fetchAllNotes()
            .then(setNotes)
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    function handleNoteCreated(note: NoteDTO) {
        setNotes(prev => [...prev, note]);
        setShowNewCard(false);
    }

    function handleNoteDeleted(id: number) {
        setNotes(prev => prev.filter(n => n.id !== id));
    }

    if (loading) {
        return <ActivityIndicator style={{ flex: 1 }} />;
    }

    if (error) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Error: {error}</Text>
            </View>
        );
    }

    return (
        <View style={{ flex: 1 }}>
            <FlatList
                data={notes}
                keyExtractor={note => note.id.toString()}
                keyboardShouldPersistTaps="handled"
                renderItem={({ item }) => <NotePageDisplay {...item} onDeleted={handleNoteDeleted} />}
                ListFooterComponent={
                    showNewCard
                        ? <NewNoteCard
                            onCreated={handleNoteCreated}
                            onDiscard={() => setShowNewCard(false)}
                          />
                        : null
                }
            />
            {!showNewCard && (
                <Pressable style={styles.addButton} onPress={() => setShowNewCard(true)}>
                    <Text style={styles.addButtonText}>+ Add Note</Text>
                </Pressable>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    addButton: {
        margin: 16,
        paddingVertical: 14,
        borderRadius: 8,
        backgroundColor: '#0a7ea4',
        alignItems: 'center',
    },
    addButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 15,
    },
});