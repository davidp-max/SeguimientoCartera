// screens/AssetDetailScreen.js
import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";

export const AssetDetailScreen = ({ route }) => {
  const { id } = route.params;
  // Aquí cargarías el dato id de Firestore, por ahora es estático
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Detalle del activo (ID: {id})</Text>
      <Text style={styles.text}>Información detallada del activo aparecerá aquí.</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8f9fa" },
  title: { fontSize: 22, marginBottom: 15 },
  text: { fontSize: 16, color: "#555" }
});
