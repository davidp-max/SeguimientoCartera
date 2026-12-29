// screens/PrivacyScreen.js
import React, { useState } from "react";
import { View, Text, Switch, StyleSheet } from "react-native";

export const PrivacyScreen = () => {
  const [ocultarImportes, setOcultarImportes] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Modo privacidad</Text>
      <Switch
        value={ocultarImportes}
        onValueChange={setOcultarImportes}
        thumbColor="#fff"
        trackColor={{ false: "#707070", true: "#19c32d" }}
      />
      <Text style={styles.text}>
        {ocultarImportes ? "Se ocultarán los importes y solo se verán porcentajes" : "Mostrar importes"}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, marginBottom: 15 },
  text: { fontSize: 16, color: "#555" }
});
