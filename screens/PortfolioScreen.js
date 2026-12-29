// screens/PortfolioScreen.js
import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { auth } from "../firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";

export const PortfolioScreen = ({ navigation }) => {
  const [positions, setPositions] = React.useState([]);

  React.useEffect(() => {
    const q = query(collection(db, "users", auth.currentUser.uid, "portfolio"), orderBy("fecha", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setPositions(data);
    });
    return () => unsub();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi cartera</Text>
      <FlatList
        data={positions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => navigation.navigate("AssetDetail", { id: item.id })}>
            <Text style={styles.itemText}>{item.símbolo}: {item.cantidad} acciones</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, marginBottom: 20 },
  item: { padding: 12, borderBottomWidth: 1, borderColor: "#e0e0e0" },
  itemText: { fontSize: 16 }
});
