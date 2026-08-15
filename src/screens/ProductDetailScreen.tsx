import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { fetchProductById } from '../services/api';
import { RootStackParamList } from '../navigation/types';
import { Product } from '../types/product';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetail'>;

export function ProductDetailScreen({ route }: Props) {
  const { productId } = route.params;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    fetchProductById(productId)
      .then((data) => {
        if (isMounted) setProduct(data);
      })
      .catch(() => {
        if (isMounted) setError('Não foi possível carregar o produto.');
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [productId]);

  if (loading) {
    return <LoadingSpinner label="Carregando produto..." />;
  }

  if (error || !product) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error ?? 'Produto não encontrado.'}</Text>
      </View>
    );
  }

  const hasDiscount = product.discountPercentage > 0;
  const finalPrice = product.price * (1 - product.discountPercentage / 100);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} />

      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.category}>{product.category}</Text>

      <View style={styles.priceRow}>
        <Text style={styles.price}>${finalPrice.toFixed(2)}</Text>
        {hasDiscount && (
          <>
            <Text style={styles.originalPrice}>${product.price.toFixed(2)}</Text>
            <Text style={styles.discount}>-{product.discountPercentage.toFixed(0)}%</Text>
          </>
        )}
      </View>

      <Text style={styles.sectionTitle}>Descrição</Text>
      <Text style={styles.description}>{product.description}</Text>

      {product.images.length > 1 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.gallery}>
          {product.images.map((uri) => (
            <Image key={uri} source={{ uri }} style={styles.galleryImage} />
          ))}
        </ScrollView>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  image: {
    width: '100%',
    height: 260,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a1a2e',
    marginTop: 16,
  },
  category: {
    fontSize: 13,
    color: '#888',
    textTransform: 'capitalize',
    marginTop: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },
  price: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  originalPrice: {
    fontSize: 15,
    color: '#aaa',
    textDecorationLine: 'line-through',
  },
  discount: {
    fontSize: 13,
    fontWeight: '700',
    color: '#e63946',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a2e',
    marginTop: 24,
  },
  description: {
    fontSize: 14,
    color: '#444',
    lineHeight: 20,
    marginTop: 8,
  },
  gallery: {
    marginTop: 20,
  },
  galleryImage: {
    width: 90,
    height: 90,
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: '#f0f0f0',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    color: '#e63946',
    fontSize: 14,
  },
});
