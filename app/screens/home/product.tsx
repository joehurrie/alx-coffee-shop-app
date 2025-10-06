import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Image, SafeAreaView, ScrollView, Text, TouchableOpacity, View } from "react-native";

const imageMap = {
  mochalatte: require("@/assets/images/mocha.jpg"),
  flatwhite: require("@/assets/images/flatwhite.jpg"),
  espresso: require("@/assets/images/espresso.jpg"),
  latte: require("@/assets/images/late.jpg"),
};

export default function ProductScreen() {
  const params = useLocalSearchParams() as Record<string, string | undefined>;
  const {
    name: paramName,
    rating: paramRating,
    price: paramPrice,
    description: paramDescription,
    imageKey: paramImageKey,
  } = params;

  // defaults when no params provided — page will load "latte" by default
  const name = paramName ?? "Latte";
  const rating = paramRating ?? "4.5";
  const price = paramPrice ?? "4.53";
  const description = paramDescription ?? "A delightful coffee experience.";
  const imageKey = (paramImageKey ?? "latte") as keyof typeof imageMap;
  const image = imageMap[imageKey] ?? imageMap.latte;

  const router = useRouter();
  const [temperature, setTemperature] = useState<"Hot" | "Iced">("Hot");
  const [size, setSize] = useState<"S" | "M" | "L">("M");

  return (
    <SafeAreaView className="flex-1 bg-black pt-24">
      <ScrollView
        className="flex-1 px-4"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Menu */}
        <View className="flex-row justify-between items-center mb-6">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text className="text-white text-lg font-semibold">{name}</Text>
          <TouchableOpacity>
            <Ionicons name="heart-outline" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Product Image */}
        <Image source={image} className="w-full h-64 rounded-lg mb-6" resizeMode="cover" />

        {/* Product Title */}
        <Text className="text-white text-xl font-bold mb-2">{name}</Text>
        <Text className="text-gray-400 text-sm mb-6">Rating: ⭐ {rating} · {description}</Text>

        {/* Temperature Selection */}
        <Text className="text-white text-base font-semibold mb-2">Temperature</Text>
        <View className="flex-row justify-between mb-6">
          {["Hot", "Iced"].map((option) => (
            <TouchableOpacity
              key={option}
              onPress={() => setTemperature(option as "Hot" | "Iced")}
              className={`flex-1 mx-1 py-2 rounded-full ${
                temperature === option ? "bg-[#C67C4E]" : "bg-[#2C2C2C]"
              }`}
            >
              <Text className="text-white text-center text-sm">{option}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Description Section */}
        <Text className="text-white text-base font-semibold mb-2">Description</Text>
        <View className="bg-[#1f1f1f] rounded-xl p-4 mb-6">
          <Text className="text-gray-300 text-sm">{description}</Text>
        </View>

        {/* Size Selection */}
        <Text className="text-white text-base font-semibold mb-2">Size</Text>
        <View className="flex-row justify-between mb-6">
          {["S", "M", "L"].map((option) => (
            <TouchableOpacity
              key={option}
              onPress={() => setSize(option as "S" | "M" | "L")}
              className={`flex-1 mx-1 py-2 border rounded-full ${
                size === option ? "border-[#C67C4E]" : "border-[#444]"
              }`}
            >
              <Text
                className={`text-center text-sm ${
                  size === option ? "text-[#C67C4E]" : "text-white"
                }`}
              >
                Size {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Price + Buy Now */}
        <Text className="text-white text-base font-semibold mb-2">Price</Text>
        <View className="flex-row items-center mb-6">
          <View className="flex-1">
            <Text className="text-white text-xl font-semibold">${price}</Text>
          </View>
          <TouchableOpacity className="flex-[2] bg-[#C67C4E] py-4 rounded-xl ml-4">
            <Text className="text-white text-center text-lg font-semibold">Buy Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
