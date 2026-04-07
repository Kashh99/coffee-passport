import { ExpoConfig, ConfigContext } from "expo/config";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: "Cupio",
  slug: "cupio",
  version: "0.1.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "automatic",
  splash: {
    backgroundColor: "#1B0E04",
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: "com.cupio.app",
  },
  android: {
    adaptiveIcon: {
      backgroundColor: "#1B0E04",
    },
    package: "com.cupio.app",
  },
  plugins: [
    "expo-router",
    "expo-camera",
    "expo-image-picker",
    "expo-location",
  ],
  scheme: "cupio",
});
