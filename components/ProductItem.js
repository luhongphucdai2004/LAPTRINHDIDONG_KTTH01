import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ProductItem({ product, onAddToCart }) {
  return (
    <View style={styles.item}>
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{product.price} VNĐ</Text>
      <Button title="Thêm vào giỏ" onPress={() => onAddToCart(product)} />
    </View>
  );
}

const styles = StyleSheet.create({
  item: { marginBottom: 16, padding: 16, borderWidth: 1, borderColor: '#ddd', borderRadius: 8 },
  name: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  price: { fontSize: 14, marginBottom: 8 },
});