import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";

/* ------------------------------------------------------------------ */
/* DATA                                                                 */
/* ------------------------------------------------------------------ */

const stories = [
  { id: "1", name: "Your Story", image: "https://i.pravatar.cc/150?img=1" },
  { id: "2", name: "Emma", image: "https://i.pravatar.cc/150?img=20" },
  { id: "3", name: "Olivia", image: "https://i.pravatar.cc/150?img=21" },
  { id: "4", name: "Sophia", image: "https://i.pravatar.cc/150?img=22" },
  { id: "5", name: "Charlotte", image: "https://i.pravatar.cc/150?img=23" },
  { id: "6", name: "James", image: "https://i.pravatar.cc/150?img=24" },
  { id: "7", name: "William", image: "https://i.pravatar.cc/150?img=25" },
  { id: "8", name: "Amelia", image: "https://i.pravatar.cc/150?img=26" },
  { id: "9", name: "Mia", image: "https://i.pravatar.cc/150?img=27" },
  { id: "10", name: "Henry", image: "https://i.pravatar.cc/150?img=28" },
  { id: "11", name: "Noah", image: "https://i.pravatar.cc/150?img=29" },
];

const posts = [
  {
    id: "1",
    username: "home.diaries",
    profile: "https://i.pravatar.cc/150?img=30",
    location: "Lahore, Pakistan",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7",
    likes: 480,
    caption: "Slow mornings and soft yellow light 🪑✨",
    comments: 25,
    time: "2 hours ago",
  },
  {
    id: "2",
    username: "book.corner",
    profile: "https://i.pravatar.cc/150?img=31",
    location: "Karachi, Pakistan",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da",
    likes: 610,
    caption: "Lost between pages today 📚",
    comments: 18,
    time: "4 hours ago",
  },
  {
    id: "3",
    username: "petal.market",
    profile: "https://i.pravatar.cc/150?img=32",
    location: "Islamabad, Pakistan",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946",
    likes: 720,
    caption: "Fresh blooms from the flower market 🌸",
    comments: 32,
    time: "6 hours ago",
  },
  {
    id: "4",
    username: "table.fables",
    profile: "https://i.pravatar.cc/150?img=33",
    location: "Multan, Pakistan",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    likes: 390,
    caption: "Dinner dates and good conversations 🍽️",
    comments: 14,
    time: "8 hours ago",
  },
  {
    id: "5",
    username: "shore.line",
    profile: "https://i.pravatar.cc/150?img=34",
    location: "Karachi Beach, Pakistan",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    likes: 880,
    caption: "Salt air and golden waves 🌊",
    comments: 41,
    time: "10 hours ago",
  },
  {
    id: "6",
    username: "midnight.drive",
    profile: "https://i.pravatar.cc/150?img=35",
    location: "Lahore, Pakistan",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    likes: 950,
    caption: "Late night drives hit different 🚗🌙",
    comments: 29,
    time: "12 hours ago",
  },
  {
    id: "7",
    username: "golden.hour",
    profile: "https://i.pravatar.cc/150?img=36",
    location: "Islamabad, Pakistan",
    image: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869",
    likes: 670,
    caption: "Chasing that golden hour sky 🌅",
    comments: 22,
    time: "1 day ago",
  },
];

/* ------------------------------------------------------------------ */
/* COMPONENTS (kept local to this file — see note at bottom)           */
/* ------------------------------------------------------------------ */

function StoryItem({ name, image, isFirst, onPress }) {
  return (
    <TouchableOpacity style={styles.storyBox} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.storyBorder, isFirst && styles.firstBorder]}>
        <Image source={{ uri: image }} style={styles.storyImage} />
      </View>
      {isFirst && (
        <View style={styles.plusButton}>
          <Text style={styles.plusText}>+</Text>
        </View>
      )}
      <Text style={styles.storyName} numberOfLines={1}>{name}</Text>
    </TouchableOpacity>
  );
}

function PostItem({ post, onPressProfile }) {
  const [liked, setLiked] = useState(false);

  return (
    <View style={styles.post}>

      <TouchableOpacity style={styles.postHeader} onPress={onPressProfile} activeOpacity={0.7}>
        <Image source={{ uri: post.profile }} style={styles.profileImage} />
        <View style={styles.userInfo}>
          <Text style={styles.username}>{post.username}</Text>
          <Text style={styles.location}>{post.location}</Text>
        </View>
        <Text style={styles.more}>•••</Text>
      </TouchableOpacity>

      <Image source={{ uri: post.image }} style={styles.postImage} />

      <View style={styles.actions}>
        <View style={styles.leftActions}>
          <TouchableOpacity onPress={() => setLiked(!liked)}>
            <Text style={[styles.actionIcon, liked && styles.liked]}>
              {liked ? "♥" : "♡"}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.actionIcon}>◯</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.actionIcon}>➤</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity>
          <Text style={styles.actionIcon}>▢</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.likes}>
        {(post.likes + (liked ? 1 : 0)).toLocaleString()} likes
      </Text>

      <Text style={styles.caption}>
        <Text style={styles.username}>{post.username} </Text>
        {post.caption}
      </Text>

      <Text style={styles.commentsCount}>
        View all {post.comments} comments
      </Text>

      <Text style={styles.time}>{post.time}</Text>

    </View>
  );
}

/* ------------------------------------------------------------------ */
/* SCREEN                                                               */
/* ------------------------------------------------------------------ */

export default function FeedScreen() {
  const router = useRouter();

  const goToProfile = (username, profileImage) => {
    router.push({ pathname: "/profile", params: { username, profileImage } });
  };

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.logo}>Instagram</Text>
        <View style={styles.headerIcons}>
          <Text style={styles.icon}>♡</Text>
          <Text style={styles.icon}>✉</Text>
        </View>
      </View>

      <FlatList
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <FlatList
            data={stories}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.storiesContainer}
            renderItem={({ item, index }) => (
              <StoryItem
                name={item.name}
                image={item.image}
                isFirst={index === 0}
                onPress={() => goToProfile(item.name, item.image)}
              />
            )}
          />
        }
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PostItem
            post={item}
            onPressProfile={() => goToProfile(item.username, item.profile)}
          />
        )}
      />

      <View style={styles.bottomNav}>
        <Text style={styles.navIcon}>⌂</Text>
        <Text style={styles.navIcon}>⌕</Text>
        <Text style={styles.navIcon}>⊞</Text>
        <Text style={styles.navIcon}>▶</Text>
        <TouchableOpacity onPress={() => goToProfile("emma.diaries", "https://i.pravatar.cc/300?img=20")}>
          <Text style={styles.navIcon}>☺</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

/* ------------------------------------------------------------------ */
/* STYLES                                                               */
/* ------------------------------------------------------------------ */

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
  logo: { fontSize: 28, fontWeight: "bold", fontStyle: "italic" },
  headerIcons: { flexDirection: "row", gap: 20 },
  icon: { fontSize: 27 },
  storiesContainer: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
  },
  storyBox: { alignItems: "center", marginRight: 15, width: 70 },
  storyBorder: {
    borderWidth: 3,
    borderColor: "#e1306c",
    borderRadius: 40,
    padding: 3,
  },
  firstBorder: { borderColor: "#ccc" },
  storyImage: { width: 62, height: 62, borderRadius: 35 },
  plusButton: {
    position: "absolute",
    bottom: 18,
    right: 5,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#2196F3",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  plusText: { color: "#fff", fontSize: 14, fontWeight: "bold" },
  storyName: { fontSize: 12, marginTop: 5, textAlign: "center" },
  post: { marginBottom: 20 },
  postHeader: { flexDirection: "row", alignItems: "center", padding: 12 },
  profileImage: { width: 42, height: 42, borderRadius: 22 },
  userInfo: { flex: 1, marginLeft: 10 },
  username: { fontWeight: "bold" },
  location: { color: "gray", fontSize: 12, marginTop: 2 },
  more: { fontSize: 20, fontWeight: "bold" },
  postImage: { width: "100%", height: 400 },
  actions: { flexDirection: "row", justifyContent: "space-between", padding: 12 },
  leftActions: { flexDirection: "row", gap: 20 },
  actionIcon: { fontSize: 27 },
  liked: { color: "red" },
  likes: { fontWeight: "bold", paddingHorizontal: 12 },
  caption: { paddingHorizontal: 12, marginTop: 5, fontSize: 14 },
  commentsCount: { color: "gray", paddingHorizontal: 12, marginTop: 6 },
  time: { color: "gray", fontSize: 11, paddingHorizontal: 12, marginTop: 3, textTransform: "uppercase" },
  bottomNav: {
    height: 65,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 0.5,
    borderTopColor: "#ddd",
    backgroundColor: "#fff",
  },
  navIcon: { fontSize: 28 },
});