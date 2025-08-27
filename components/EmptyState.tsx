import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const EmptyState: React.FC = () => {
  return (
    <View style={styles.box}>
      <Text style={styles.title}>No tasks yet</Text>
      <Text style={styles.sub}>Add your first task above</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  box: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 18, fontWeight: '800' },
  sub: { marginTop: 6, color: '#666' },
});

export default EmptyState;   
