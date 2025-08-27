/**
 * Task Manager — frontend-only demo.
 * Requirements: add/complete/delete, local state, basic UI feedback.
 * Allows a brief description per task. No persistence/external libs.
 */
import React, { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Keyboard,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import TaskItem, { type Task } from './components/TaskItem';
import EmptyState from './components/EmptyState';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // Guard: only add when title has non-whitespace
  const canAdd = title.trim().length > 0;

  /** Add new task (title required, description optional) */
  function addTask() {
    if (!canAdd) return;
    const t: Task = {
      id: (global as any).crypto?.randomUUID?.() ?? String(Date.now()),
      title: title.trim(),
      description: description.trim() || undefined, 
      done: false,
      createdAt: Date.now(),
    };
    setTasks(prev => [t, ...prev]);
    setTitle('');
    setDescription('');
    Keyboard.dismiss();
  }

  /** Memoized handlers to keep logic stable across renders */
  const onToggle = useCallback((id: string) => {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  }, []);

  const onDelete = useCallback((id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  }, []);

  /** Confirm + delete flow */
  function confirmDelete(id: string) {
    const t = tasks.find(x => x.id === id);
    if (!t) return;
    Alert.alert('Delete task', `Remove “${t.title}”?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => onDelete(id) },
    ]);
  }

  
  const sorted = useMemo(() => {
    return [...tasks].sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      return b.createdAt - a.createdAt;
    });
  }, [tasks]);

  return (
    <SafeAreaView style={s.root}>
      {/* Header */}
      <View style={s.header}>
        <Text style={s.h1}>Tasks</Text>
        <Text style={s.count}>
          {tasks.filter(t => !t.done).length} open · {tasks.filter(t => t.done).length} done
        </Text>
      </View>

      {/* Input area (title + brief description + Add) */}
      <View style={s.inputRow}>
        <View style={s.inputCol}>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Title (required)"
            style={s.input}
            returnKeyType="next"
            accessibilityLabel="Task title"
          />
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Brief description (optional)"
            style={s.input}
            returnKeyType="done"
            onSubmitEditing={addTask}
            accessibilityLabel="Task description"
          />
        </View>
        <Text
          onPress={canAdd ? addTask : undefined}
          style={[s.addBtn, !canAdd && s.addBtnDisabled]}
          accessibilityRole="button"
          accessibilityState={{ disabled: !canAdd }}
        >
          Add
        </Text>
      </View>

      {/* List */}
      {sorted.length === 0 ? (
        <EmptyState />
      ) : (
        <FlatList
          data={sorted}
          keyExtractor={item => item.id}
          ItemSeparatorComponent={() => <View style={s.sep} />}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onToggle={() => onToggle(item.id)}
              onDelete={() => confirmDelete(item.id)}
            />
          )}
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      )}
    </SafeAreaView>
  );
};

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F7F7F7' },
  header: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 6 },
  h1: { fontSize: 24, fontWeight: '800' },
  count: { color: '#666', marginTop: 2 },

  // Inputs
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'flex-start',
  },
  inputCol: { flex: 1, gap: 8 },
  input: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    fontSize: 16,
  },
  addBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    fontWeight: '700',
    backgroundColor: '#111',
    color: '#fff',
    overflow: 'hidden',
  },
  addBtnDisabled: { opacity: 0.4 },

  // List
  sep: { height: 1, backgroundColor: '#eee', marginLeft: 16 },
});

export default App;
