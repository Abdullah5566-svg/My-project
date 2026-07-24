import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

const highlights = [
  { id: "1", title: "Cats", image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d" },
  { id: "2", title: "Cars", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70" },
  { id: "3", title: "Night", image: "https://images.unsplash.com/photo-1519669417670-68775a50919e" },
  { id: "4", title: "Concerts", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3" },
  { id: "5", title: "Beach", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
];

const gridPosts = [
  "https://images.unsplash.com/photo-1495360010541-f48722b34f7d",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
  "https://images.unsplash.com/photo-1519669417670-68775a50919e",
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  "https://images.unsplash.com/photo-1533738363-b7f9aef128ce",
  "https://images.unsplash.com/photo-1494256997604-768d1f608cac",
  "https://images.unsplash.com/photo-1511044568932-338cba0ad803",
  "https://images.unsplash.com/photo-1517849845537-4d257902861a",
  "https://images.unsplash.com/photo-1493962853295-0fd70327578a",
  "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f",
  "https://images.unsplash.com/photo-1493246507139-91e8fad9978e",
];

function HighlightItem({ title, image }) {
  return (
    <View style={styles.box}>
      <View style={styles.border}>
        <Image source={{ uri: image }} style={styles.image} />
      </View>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

export default function ProfileScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Posts");

  // params from expo-router are always strings; fall back to a default
  // profile if this screen is opened with no params at all.
  const {
    username = "emma.diaries",
    profileImage = "https://i.pravatar.cc/300?img=20",
  } = useLocalSearchParams();

  const { width: screenWidth } = useWindowDimensions();
  const gridImageSize = screenWidth / 3;

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.headerIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerUsername}>{username}</Text>
        <Text style={styles.headerIcon}>☰</Text>
      </View>

      <FlatList
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <View style={styles.profileRow}>
              <Image
                source={{ uri: profileImage }}
                style={styles.profileImageLarge}
              />
              <View style={styles.statsRow}>
                <View style={styles.statBox}>
                  <Text style={styles.statNumber}>12</Text>
                  <Text style={styles.statLabel}>Posts</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statNumber}>10.5K</Text>
                  <Text style={styles.statLabel}>Followers</Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statNumber}>420</Text>
                  <Text style={styles.statLabel}>Following</Text>
                </View>
              </View>
            </View>

            <View style={styles.bioSection}>
              <Text style={styles.fullName}>{username} ✨</Text>
              <Text style={styles.bioText}>Cat mom 🐱 | Car enthusiast 🚗</Text>
              <Text style={styles.bioText}>Night owl 🌙 | Concerts & beach days 🏖️</Text>
              <Text style={styles.website}>
                www.{String(username).replace(/\s+/g, "").toLowerCase()}.com
              </Text>
            </View>

            <View style={styles.buttonsRow}>
              <TouchableOpacity style={styles.profileButton}>
                <Text style={styles.buttonText}>Edit Profile</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.profileButton}>
                <Text style={styles.buttonText}>Share Profile</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.profileButton}>
                <Text style={styles.buttonText}>Contact</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={highlights}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.highlightsContainer}
              renderItem={({ item }) => (
                <HighlightItem title={item.title} image={item.image} />
              )}
            />

            <View style={styles.tabsRow}>
              {["Posts", "Reels", "Tagged"].map((tab) => (
                <TouchableOpacity
                  key={tab}
                  style={styles.tab}
                  onPress={() => setActiveTab(tab)}
                >
                  <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                    {tab}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        }
        data={gridPosts}
        keyExtractor={(item, index) => index.toString()}
        numColumns={3}
        renderItem={({ item }) => (
          <Image
            source={{ uri: item }}
            style={[styles.gridImage, { width: gridImageSize, height: gridImageSize }]}
          />
        )}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
  },
  headerUsername: { fontSize: 20, fontWeight: "bold" },
  headerIcon: { fontSize: 24 },
  profileRow: { flexDirection: "row", alignItems: "center", paddingHorizontal: 15, marginTop: 10 },
  profileImageLarge: { width: 90, height: 90, borderRadius: 45 },
  statsRow: { flex: 1, flexDirection: "row", justifyContent: "space-around", marginLeft: 15 },
  statBox: { alignItems: "center" },
  statNumber: { fontWeight: "bold", fontSize: 18 },
  statLabel: { fontSize: 13, color: "#333" },
  bioSection: { paddingHorizontal: 15, marginTop: 12 },
  fullName: { fontWeight: "bold", fontSize: 15 },
  bioText: { fontSize: 14, marginTop: 3, color: "#333" },
  website: { fontSize: 14, marginTop: 4, color: "#3897f0", fontWeight: "600" },
  buttonsRow: { flexDirection: "row", paddingHorizontal: 15, marginTop: 12, gap: 8 },
  profileButton: {
    flex: 1,
    backgroundColor: "#efefef",
    paddingVertical: 7,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { fontWeight: "600", fontSize: 13 },
  highlightsContainer: { paddingVertical: 14, paddingHorizontal: 10 },
  tabsRow: {
    flexDirection: "row",
    borderTopWidth: 0.5,
    borderTopColor: "#ddd",
    marginTop: 10,
  },
  tab: { flex: 1, alignItems: "center", paddingVertical: 10 },
  tabText: { color: "gray", fontWeight: "600" },
  activeTabText: { color: "#000", borderBottomWidth: 2, borderBottomColor: "#000" },
  box: { alignItems: "center", marginRight: 15, width: 70 },
  border: {
    borderWidth: 2,
    borderColor: "#ccc",
    borderRadius: 40,
    padding: 3,
  },
  image: { width: 62, height: 62, borderRadius: 35 },
  title: { fontSize: 12, marginTop: 5 },
  gridImage: {
    borderWidth: 0.5,
    borderColor: "#fff",
  },
});