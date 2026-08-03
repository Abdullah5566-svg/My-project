import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  Platform,
} from "react-native";

export default function Index() {
  const student = {
    name: "Maryam Hussain",
    regNo: "FA23-AI-117",
    department: "Artificial Intelligence",
    semester: "5th Semester",
    email: "maryam.hussain@gmail.com",
    image:
      "https://randomuser.me/api/portraits/women/68.jpg",
  };

  const showProfile = () => {
    if (Platform.OS === "web") {
      alert("Welcome to React Native!");
    } else {
      Alert.alert("Welcome", "Welcome to React Native!");
    }
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>

        <View style={styles.circle1} />
        <View style={styles.circle2} />
        <View style={styles.circle3} />
        <View style={styles.circle4} />
        <View style={styles.circle5} />

        <Text style={styles.heading}>
          Student Profile
        </Text>

        <Image
          source={{ uri: student.image }}
          style={styles.profileImage}
        />

      </View>

      <View style={styles.card}>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Student Name</Text>
          <Text style={styles.value}>{student.name}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Registration Number</Text>
          <Text style={styles.value}>{student.regNo}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Department</Text>
          <Text style={styles.value}>{student.department}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Semester</Text>
          <Text style={styles.value}>{student.semester}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{student.email}</Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={showProfile}
        >
          <Text style={styles.buttonText}>
            View Profile
          </Text>
        </TouchableOpacity>

      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          React Native Internship
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#EEF5FF",
  },

  header: {
    height: 320,
    backgroundColor: "#1565C0",
    borderBottomLeftRadius: 45,
    borderBottomRightRadius: 45,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  heading: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 20,
    zIndex: 5,
  },

  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 5,
    borderColor: "#FFFFFF",
    zIndex: 5,
  },
  circle1: {
    position: "absolute",
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: "rgba(255,255,255,0.08)",
    top: -100,
    left: -80,
  },

  circle2: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(255,255,255,0.12)",
    top: 30,
    right: -40,
  },

  circle3: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(255,255,255,0.10)",
    bottom: 40,
    left: 30,
  },

  circle4: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.15)",
    bottom: 70,
    right: 60,
  },

  circle5: {
    position: "absolute",
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(255,255,255,0.18)",
    top: 80,
    left: 140,
  },

  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginTop: -45,
    borderRadius: 22,
    padding: 20,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },

  infoBox: {
    marginBottom: 14,
  },
  label: {
    color: "#1565C0",
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 5,
  },

  value: {
    backgroundColor: "#F1F8FF",
    borderWidth: 1,
    borderColor: "#D6E8FF",
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    color: "#333333",
  },

  button: {
    marginTop: 20,
    backgroundColor: "#1565C0",
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  footer: {
    alignItems: "center",
    marginVertical: 30,
  },

  footerText: {
    color: "#1565C0",
    fontSize: 16,
    fontWeight: "700",
  },

});