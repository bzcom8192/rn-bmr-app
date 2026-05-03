import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/bmr");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/excercise.jpg")}
        style={styles.imglogo}
      />
      <Text style={styles.txt1}>BMR Calculator</Text>
      <ActivityIndicator size="large" color="#ffffff" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffceff",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },
  txt1: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#c70690",
  },
  imglogo: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 8,
    borderColor: "#d933aa",
  }
});