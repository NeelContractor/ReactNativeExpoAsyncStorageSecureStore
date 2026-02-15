import AsyncStorage from "@react-native-async-storage/async-storage";
import * as SecureStore from "expo-secure-store";
import { useState } from "react";
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

export default function HomeScreen() {
  const [note, setNote] = useState("");
  const [secret, setSecret] = useState("");
  const [loadedNote, setLoadedNote] = useState("");
  const [loadedSecret, setLoadedSecret] = useState("");

  // AsyncStorage
  const saveNote = async () => {
    await AsyncStorage.setItem("note", note);
    Alert.alert("Saves to AsyncStorage");
    setNote("")
  };

  const loadNote = async () => {
    const data = await AsyncStorage.getItem("note");
    setLoadedNote(data || "No Notes");
  }

  // SecureStorage
  const saveSecret = async () => {
    await SecureStore.setItemAsync("secret", secret);
    Alert.alert("Saved to SecureStore");
    setSecret("")
  }
  
  const loadSecret = async () => {
    const data = await SecureStore.getItemAsync("secret");
    setLoadedSecret(data || "No secret");
  }

  // clear
  const clearAll = async () => {
    await AsyncStorage.removeItem("note");
    await SecureStore.deleteItemAsync("secret");
    setLoadedNote("")
    setLoadedSecret("")
    Alert.alert("Cleared");
  }


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Storage Practice</Text>
      <Text style={styles.text}>Async Storage & Secure Store</Text>

      {/* AsyncStorage */}
      <Text style={styles.section}>AsyncStorage (normal data)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter note"
        value={note}
        onChangeText={setNote}
      />
      <Button title="Save Note" onPress={saveNote} />
      <Button title="Load Note" onPress={loadNote} />
      <Text style={styles.text}>Loaded: {loadedNote}</Text>

      {/* SecureStore */}
      <Text style={styles.section}>SecureStore (sensitive)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter secret key"
        value={secret}
        onChangeText={setSecret}
      />
      <Button title="Save Secret" onPress={saveSecret} />
      <Button title="Load Secret" onPress={loadSecret} />
      <Text style={styles.text}>Loaded: {loadedSecret}</Text>

      <View style={{ height: 20 }} />
      <Button title="Clear All" onPress={clearAll} color="red" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 40,
    gap: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center"
  },
  section: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "600",
    color: "#fff"
  },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 8,
    borderColor: "#fff",
    color: "#fff"
  },
  text: {
    color: "#fff",
    textAlign: "center"
  },
});