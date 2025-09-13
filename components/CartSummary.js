import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CartSummary({ totalItems, totalPrice }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Giỏ hàng: {totalItems} sản phẩm</Text>
      <Text style={styles.text}>Tổng tiền: {totalPrice} VNĐ</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  text: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
});