import { FlatList, Pressable, StyleSheet, Text } from 'react-native';
import { CategoryOption } from '../types/product';

interface CategoryTabProps {
  categories: CategoryOption[];
  selected: string;
  onSelect: (slug: string) => void;
}

export function CategoryTab({ categories, selected, onSelect }: CategoryTabProps) {
  return (
    <FlatList
      horizontal
      data={categories}
      keyExtractor={(item) => item.slug}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => {
        const isActive = item.slug === selected;
        return (
          <Pressable
            style={[styles.tab, isActive && styles.tabActive]}
            onPress={() => onSelect(item.slug)}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>{item.label}</Text>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#eee',
    marginRight: 8,
  },
  tabActive: {
    backgroundColor: '#1a1a2e',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
  },
  labelActive: {
    color: '#fff',
  },
});
