import { Tabs } from "expo-router";
import { icons } from "@/app/constants/icons";
import { Image } from "react-native";

export default function TabLayout() {
  return <Tabs screenOptions={{
    headerShown: false,
    tabBarStyle: {
      backgroundColor: "black",
      borderTopColor: "black",
      borderTopWidth: 1,
      paddingTop: 10,
      paddingBottom: 10,
      paddingHorizontal: 20,
      borderRadius: 20,
      marginHorizontal: 20,
      marginBottom: 20,
      marginTop: 20,
      marginLeft: 20,
      marginRight: 20,
      position: "absolute",
      bottom: 20,
      left: 20,
      right: 20,
      elevation: 0,
      shadowOpacity: 0,
      shadowOffset: { width: 0, height: 0 },
      shadowRadius: 0,
    },
    tabBarActiveTintColor: "white",
    tabBarInactiveTintColor: "gray",
    tabBarLabelStyle: {
      fontSize: 12,
      fontWeight: "bold",
    },
    tabBarIconStyle: {
      width: 20,
      height: 20,
    },
    tabBarIcon: ({ color, size }) => {
      return <Image source={icons.home} style={{ width: size, height: size }} />;
      },
  }}>
    <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color, size }) => {
      return <Image source={icons.home} style={{ width: size, height: size }} />;
    } }} />
    <Tabs.Screen name="subscriptions" options={{ title: "Subscriptions", tabBarIcon: ({ color, size }) => {
      return <Image source={icons.wallet} style={{ width: size, height: size }} />;
    } }} />
  </Tabs>;
}
