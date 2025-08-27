import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';


export type Task = {
  id: string;
  title: string;
  description?: string;   
  done: boolean;
  createdAt: number;
};

type Props = {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
};

// Renders one task row with toggle + delete 
const TaskItem: React.FC<Props> = ({ task, onToggle, onDelete }) => {
  return (
    <View style={styles.row}>
      <Pressable
        onPress={onToggle}
        hitSlop={8}
        style={[styles.checkbox, task.done && styles.checked]}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: task.done }}
        accessibilityLabel={task.title}
      />
     <View style={styles.body}>
  <Text numberOfLines={1} style={[styles.title, task.done && styles.strike]}>
    {task.title}
  </Text>

  {!!task.description && (
    <Text numberOfLines={2} style={[styles.desc, task.done && styles.strike]}>
      {task.description}
    </Text>
  )}
</View>
      <Pressable onPress={onDelete} hitSlop={8} accessibilityRole="button" accessibilityLabel="Delete task">
        <Text style={styles.delete}>✕</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#fff' },
  checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: '#111' },
  checked: { backgroundColor: '#111' },
  body: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600' },
  strike: { textDecorationLine: 'line-through', color: '#666' },
  desc: { marginTop: 2, color: '#666' },
  delete: { fontSize: 18, paddingHorizontal: 6 },
  
});

export default TaskItem;
