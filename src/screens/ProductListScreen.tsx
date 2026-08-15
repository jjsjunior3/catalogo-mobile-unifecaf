import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { CategoryTab } from '../components/CategoryTab';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ProductCard } from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import { logout } from '../store/slices/authSlice';
import { useAppDispatch } from '../store/store';
import { CATEGORIES_BY_GENDER } from '../types/product';
import { RootStackParamList } from '../navigation/types';

export function ProductListScreen() {
  const route = useRoute();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();

  const { gender } = route.params as { gender: 'masculino' | 'feminino' };
  const categories = CATEGORIES_BY_GENDER[gender];

  const [selectedCategory, setSelectedCategory] = useState(categories[0].slug);
  const { products, loading, error } = useProducts(selectedCategory);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {gender === 'masculino' ? 'Masculino' : 'Feminino'}
        </Text>
        <Pressable onPress={() => dispatch(logout())}>
          <Text style={styles.logout}>Sair</Text>
        </Pressable>
      </View>

      <CategoryTab
        categories={categories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      {loading && <LoadingSpinner label="Carregando produtos..." />}

      {!loading && error && (
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {!loading && !error && (
        <FlatList
          data={products}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
            />
          )}
          ListEmptyComponent={
            <View style={styles.centered}>
              <Text style={styles.emptyText}>Nenhum produto encontrado.</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  logout: {
    fontSize: 14,
    fontWeight: '600',
    color: '#e63946',
  },
  list: {
    paddingBottom: 24,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 48,
  },
  errorText: {
    color: '#e63946',
    fontSize: 14,
  },
  emptyText: {
    color: '#888',
    fontSize: 14,
  },
});
