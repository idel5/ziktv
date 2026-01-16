import { StyleSheet } from "react-native";
// import readLocalJsonFile from "../../helpers/reader";
import EditScreenInfo from "@/components/EditScreenInfo";
import { Text, View } from "@/components/Themed";
import { useState, useEffect } from "react";
// import channelsData from "../../data/channels.js";
import categoryData from "../../data/categories.js";
import { ScrollView } from "react-native";

// import RNFS from "react-native-fs";
// import fs from "react-native-fs";

export default function TabOneScreen() {
  async function fetchCategories() {
    try {
      setCategories(categoryData);
    } catch (error) {
      console.error("Error loading channels:", error);
    }
  }
  const [categories, setCategories] = useState([
    {
      id: "auto",
      name: "Auto",
      description:
        "Programming related to cars, motorcycles, and other automobiles",
    },
  ]);

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <>
      <View style={styles.head}>
        <Text style={styles.title}>Channels</Text>
        <View
          style={styles.separator}
          lightColor="#eee"
          darkColor="rgba(255,255,0,.6)"
        />
      </View>

      <ScrollView style={styles.container}>
        {categories.map((category) => (
          <View
            key={category.id + "_container"}
            style={{
              paddingTop: 10,
              paddingBottom: 10,
              paddingLeft: 24,
              borderBottomWidth: 1,
              borderBottomColor: "#ccc",
              width: "100%",
              display: "flex",

              // alignItems: "flex-start",
            }}
          >
            <Text key={category.id} style={styles.categoryName}>
              {category.name}
            </Text>
          </View>
        ))}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  head: {
    display: "flex",
    alignItems: "center",
  },
  container: {
    display: "flex",
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  separator: {
    marginVertical: 8,
    height: 1,
    width: "80%",
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "500",
  },
});
