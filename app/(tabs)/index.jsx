import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function App() {
  const [screen, setScreen] = useState("home");

  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState([
    { id: "1", title: "Complete Assignment", completed: false },
    { id: "2", title: "Learn React Native", completed: false },
    { id: "3", title: "Read a Book", completed: false },
    { id: "4", title: "Go for a Walk", completed: false },
    { id: "5", title: "Submit Lab Work", completed: false },
  ]);

  const addTask = () => {
    if (task.trim() === "") {
      Alert.alert("Empty Task", "Please enter a task.");
      return;
    }

    setTasks([
      ...tasks,
      {
        id: Date.now().toString(),
        title: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  if (screen === "settings") {
    return (
      <View style={styles.page}>
        <Text style={styles.pageTitle}>⚙ Settings</Text>

        <Text style={styles.pageText}>
          • Notifications : ON
        </Text>

        <Text style={styles.pageText}>
          • Dark Mode : OFF
        </Text>

        <Text style={styles.pageText}>
          • Version : 1.0
        </Text>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => setScreen("home")}
        >
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (screen === "stats") {
    return (
      <View style={styles.page}>
        <Text style={styles.pageTitle}>📊 Stats</Text>

        <Text style={styles.pageText}>
          Total Tasks : {tasks.length}
        </Text>

        <Text style={styles.pageText}>
          Completed :
          {" "}
          {tasks.filter((t) => t.completed).length}
        </Text>

        <Text style={styles.pageText}>
          Pending :
          {" "}
          {tasks.filter((t) => !t.completed).length}
        </Text>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => setScreen("home")}
        >
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.heading}>
          My To-Do List
        </Text>
      </View>

      <View style={styles.inputRow}>

        <TextInput
          placeholder="Enter Task..."
          value={task}
          onChangeText={setTask}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.addBtn}
          onPress={addTask}
        >
          <Text style={styles.addText}>
            Add Task
          </Text>
        </TouchableOpacity>

      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (

          <TouchableOpacity
            style={styles.card}
            onPress={() => toggleTask(item.id)}
          >

            <View style={styles.number}>
              <Text style={styles.numberText}>
                {index + 1}
              </Text>
            </View>

            <Text
              style={[
                styles.taskText,
                item.completed && styles.completed,
              ]}
            >
              {item.title}
            </Text>

            <TouchableOpacity
              onPress={() => deleteTask(item.id)}
            >
              <Ionicons
                name="trash"
                size={24}
                color="#E57373"
              />
            </TouchableOpacity>

          </TouchableOpacity>

        )}
      />

      <View style={styles.totalBox}>
        <Text style={styles.total}>
          Total Tasks : {tasks.length}
        </Text>
      </View>

      <View style={styles.bottomBar}>

        <TouchableOpacity
          onPress={() => setScreen("home")}
        >
          <Ionicons
            name="home"
            size={28}
            color="#5D7B6F"
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setScreen("stats")}
        >
          <Ionicons
            name="stats-chart"
            size={28}
            color="#5D7B6F"
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setScreen("settings")}
        >
          <Ionicons
            name="settings"
            size={28}
            color="#5D7B6F"
          />
        </TouchableOpacity>

      </View>

    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8F4",
    paddingTop: 55,
    paddingHorizontal: 18,
  },

  header: {
    backgroundColor: "#8BB174", // Soft Sage Green
    padding: 20,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 20,
    elevation: 5,
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },

  inputRow: {
    flexDirection: "row",
    marginBottom: 18,
    justifyContent: "space-between",
  },

  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#D6E5CF",
  },

  addBtn: {
    backgroundColor: "#E7A977", // Peach
    paddingHorizontal: 18,
    justifyContent: "center",
    borderRadius: 12,
    elevation: 3,
  },

  addText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    elevation: 3,
  },

  number: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#D6E5CF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },

  numberText: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#4F6F52",
  },

  taskText: {
    flex: 1,
    fontSize: 17,
    color: "#333",
  },

  completed: {
    textDecorationLine: "line-through",
    color: "gray",
  },

  totalBox: {
    backgroundColor: "#D6E5CF",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 18,
  },

  total: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4F6F52",
  },

  bottomBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    paddingVertical: 16,
    borderRadius: 18,
    elevation: 6,
  },

  page: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F8F4",
    padding: 20,
  },

  pageTitle: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#4F6F52",
    marginBottom: 30,
  },

  pageText: {
    fontSize: 20,
    marginBottom: 15,
    color: "#555",
  },

  backBtn: {
    marginTop: 30,
    backgroundColor: "#E7A977",
    paddingHorizontal: 35,
    paddingVertical: 12,
    borderRadius: 12,
  },

  backText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
});