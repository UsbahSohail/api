import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, Pressable } from "react-native";
import { getPost, deletePost, updatePost } from "../api/PostApi";
import Form from "./Form";

const Post = () => {
  const [data, setData] = useState([]);
  const [updateData, setUpdateData] = useState(null); // store post for editing

  const handleDeletePost = async (id) => {
    try {
      const res = await deletePost(id);
      if (res.status === 200) {
        const newData = data.filter((item) => item.id !== id);
        setData(newData);
      }
    } catch (error) {
      console.log("Error deleting post:", error);
    }
  };

  const handleAddPost = (post) => {
    const newPost = { ...post, id: Date.now() };
    setData([...data, newPost]);
  };

  const handleUpdatePost = async (post) => {
    try {
      const res = await updatePost(updateData.id, post);
      if (res.status === 200) {
        const updated = data.map((item) =>
          item.id === updateData.id ? { ...item, ...post } : item
        );
        setData(updated);
        setUpdateData(null); // clear editing mode
      }
    } catch (error) {
      console.log("Error updating post:", error);
    }
  };

  useEffect(() => {
    const getPostData = async () => {
      try {
        const res = await getPost();
        setData(res.data);
      } catch (error) {
        console.log("Error fetching post:", error);
      }
    };
    getPostData();
  }, []);

  return (
    <View>
      <Form
        onSubmit={updateData ? handleUpdatePost : handleAddPost}
        initialData={updateData}
        isEditing={!!updateData}
      />

      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>
              {item.id}. {item.title}
            </Text>
            <Text>{item.body}</Text>

            <View style={styles.buttonContainer}>
              <Pressable
                style={[styles.button, styles.editButton]}
                onPress={() => setUpdateData(item)}
              >
                <Text style={styles.buttonText}>EDIT</Text>
              </Pressable>

              <Pressable
                style={[styles.button, styles.deleteButton]}
                onPress={() => handleDeletePost(item.id)}
              >
                <Text style={styles.buttonText}>DELETE</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default Post;

// ✅ Styles
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f8f8f8",
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 12,
    borderRadius: 10,
    elevation: 3, // shadow for Android
    shadowColor: "#000", // shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  buttonContainer: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "space-between",
  },
  button: {
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
    width: "45%",
  },
  editButton: {
    backgroundColor: "#4caf50",
  },
  deleteButton: {
    backgroundColor: "#f44336",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
