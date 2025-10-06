import TabIcon from "@/components/TabIconTab";
import { Tabs } from "expo-router";

export default function Layout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 84,
          backgroundColor: "#1d1c1cff",
          borderTopWidth: 0,
          paddingBottom: 10,
          paddingTop: 10,
        },
        tabBarActiveTintColor: "#C67C4E",
        tabBarInactiveTintColor: "gray",
        tabBarIcon: ({ color, size, focused }) => (
          <TabIcon
            routeName={route.name}
            color={color}
            size={size}
            focused={focused}
          />
        ),
      })}
    >
      <Tabs.Screen name="home/home" />
      <Tabs.Screen name="home/product" />
      <Tabs.Screen name="home/order" />
      <Tabs.Screen name="home/delivery" />

    </Tabs>
  );
}
