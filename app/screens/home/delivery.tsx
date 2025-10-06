import { FontAwesome } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";

export default function Delivery() {
  // Animated counter for minutes and seconds left
  const [timeLeft, setTimeLeft] = useState(12 * 60 + 32); // 10 min 32 sec
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        // When timer reaches 6 minutes, increment to 9 minutes
        if (prev === 6 * 60) {
          return 9 * 60 + (prev % 60);
        }
        // When timer reaches zero, reset to 10 min 32 sec
        if (prev === 0) {
          return 10 * 60 + 32;
        }
        return prev > 0 ? prev - 1 : 0;
      });
    }, 1000); // decrease every second
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <ScrollView className="flex-1 bg-black px-4 pt-24">
      {/* Courier Info */}
      <View className="bg-[#1f1f1f] rounded-xl p-4 flex-row items-center mb-4">
        <Image
          source={require("@/assets/images/courier.jpg")}
          className="w-12 h-12 rounded-full"
        />
        <View className="ml-3 flex-1">
          <Text className="text-white font-semibold">Robert Wekesa</Text>
          <Text className="text-gray-400 text-sm">Personal Courier</Text>
        </View>
        <FontAwesome name="phone" size={22} color="#C67C4E" />
      </View>
      <View className="bg-[#C67C4E] rounded-xl p-3 mb-4 flex-row items-center">
        <FontAwesome name="bell" size={22} color="#fff" />
        <Text className="text-white ml-3">New message: Your package is arriving soon!</Text>
      </View>

      {/* Animated Counter */}
      

      

      {/* Track your package */}
      <View className="mb-6">
        <Text className="text-white text-lg font-semibold mb-2">Track your package</Text>
        <Text className="text-gray-400 mb-2">Delivery to Jl. Kepa Sutoyo</Text>
        {/* Progress Bar */}
        <View className="w-full h-2 bg-gray-700 rounded-full mb-2">
          <View className="h-2 bg-[#C67C4E] rounded-full" style={{ width: "60%" }} />
        </View>
      </View>

      {/* Delivery Status Card */}
      

      {/* Notification Section */}
      
      {/* Map Section (moved below courier and info) */}
      <View className="bg-white rounded-xl mb-6 overflow-hidden" style={{ height: 220 }}>
        <Image
          source={require("@/assets/images/map.jpg")}
          className="w-full h-full"
          resizeMode="cover"
        />
      </View>
      
      <View className="bg-[#1f1f1f] rounded-xl p-4 mb-4 flex-row items-center">
        <FontAwesome name="check-circle" size={28} color="#C67C4E" />
        <View className="ml-3 flex-1">
          <Text className="text-white font-semibold">Delivered your order</Text>
          <Text className="text-gray-400 text-sm">
            The rider will deliver your goods to you in the shortest possible time.
          </Text>
        </View>
      </View>
      <View className="items-center mb-6">
        <Text className="text-white text-4xl font-bold mb-1">
          {minutes} min, {seconds.toString().padStart(2, "0")} sec
        </Text>
        <Text className="text-gray-400 text-base">Estimated delivery time</Text>
      </View>
    </ScrollView>
  );
}