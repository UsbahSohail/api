import React, { useState, useEffect } from "react";
import { View, TextInput, Pressable, Text, StyleSheet } from "react-native";

const Form = ({ onSubmit, initialData, isEditing }) => {
  const [formData, setFormData] = useState({ title: "", body: "" });

  useEffect(() => {
    if (initialData) {
      setFormData({ title: initialData.title, body: initialData.body });
    }
  }, [initialData]);

  const handleSubmit = () => {
    if (!formData.title || !formData.body) {
      console.log("Please enter title and body");
      return;
    }
    onSubmit(formData);
    setFormData({ title: "", body: "" });
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter Title"
        placeholderTextColor="#4c4646ff"
        value={formData.title}
        onChangeText={(text) => setFormData({ ...formData, title: text })}
      />

      <TextInput
        style={styles.input}
        placeholder="Enter Body"
        placeholderTextColor="#4c4646ff"
        value={formData.body}
        onChangeText={(text) => setFormData({ ...formData, body: text })}
      />

      <Pressable style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>
          {isEditing ? "Update Post" : "Add Post"}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    margin: 10,
    backgroundColor: "#fff",
    borderRadius: 5,
    elevation: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 10,
    borderRadius: 5,
  },
  button: {
    backgroundColor: "#23c451ff",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export default Form;  