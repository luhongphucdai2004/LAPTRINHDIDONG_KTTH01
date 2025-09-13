import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import ProductList from './components/ProductList';
import CartSummary from './components/CartSummary';

const products = [
  { id: '1', name: 'Vé concert khu A', price: 100000 },
  { id: '2', name: 'Vé concert khu B', price: 150000 },
  { id: '3', name: 'Vé concert khu C', price: 200000 },
];

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const totalItems = cart.length;
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={styles.container}>
      <CartSummary totalItems={totalItems} totalPrice={totalPrice} />
      <ProductList products={products} onAddToCart={addToCart} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
});