import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import HomeScreen from "../screens/HomeScreen";
import DiscoverScreen from "../screens/DiscoverScreen";
import RankScreen from "../screens/RankScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();

type IconName = React.ComponentProps<typeof Ionicons>["name"];

const tabs: { name: string; component: React.ComponentType; icon: IconName; iconFocused: IconName }[] = [
  { name: "Home", component: HomeScreen, icon: "home-outline", iconFocused: "home" },
  { name: "Discover", component: DiscoverScreen, icon: "compass-outline", iconFocused: "compass" },
  { name: "Rank", component: RankScreen, icon: "swap-vertical-outline", iconFocused: "swap-vertical" },
  { name: "Profile", component: ProfileScreen, icon: "person-outline", iconFocused: "person" },
];

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#1B0E04",
        tabBarInactiveTintColor: "#8B7355",
        tabBarStyle: {
          backgroundColor: "#FDFBF7",
          borderTopColor: "#E0D6C8",
          paddingBottom: 4,
        },
      }}
    >
      {tabs.map((tab) => (
        <Tab.Screen
          key={tab.name}
          name={tab.name}
          component={tab.component}
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons name={focused ? tab.iconFocused : tab.icon} size={size} color={color} />
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
}
