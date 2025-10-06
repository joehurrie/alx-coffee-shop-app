import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OrderScreen() {
  const [deliveryType, setDeliveryType] = useState<"Deliver" | "Pick Up">("Deliver");
  const router = useRouter();

  const orderedItemImage = require("@/assets/images/late.jpg");
  const promoBannerImage = require("@/assets/images/cofeecup.jpg");

  return (
    <SafeAreaView className="flex-1 bg-black pt-10">
      <ScrollView
        className="flex-1 px-4"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      ><View className="flex-row justify-between items-center mb-6">
        <TouchableOpacity onPress={() => router.push("/screens/home/product")}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-white text-lg font-semibold">Order</Text>
        <TouchableOpacity>
          <Ionicons name="cart-outline" size={24} color="white" />
        </TouchableOpacity>
      </View>
        {/* Promo Banner */}
        <View className="mb-6 mt-4">
          <Image
            source={promoBannerImage}
            className="w-full h-32 rounded-xl"
            resizeMode="cover"
          />
        </View>
        
        {/* Order Summary */}
        <Text className="text-white text-base font-semibold mb-2">Order Summary</Text>
        <View className="bg-[#1f1f1f] rounded-xl p-4 mb-4">
          <Text className="text-white text-sm mb-1">Caffe Mocha · Doco Town</Text>
          <Text className="text-gray-400 text-sm">Quantity: 1</Text>
        </View>

        {/* Ordered Item Image */}
        <View className="items-start mb-4">
          <Image
            source={orderedItemImage}
            className="w-24 h-24 rounded-full"
            resizeMode="cover"
          />
        </View>
        {/* Top Tabs */}
        <View className="flex-row justify-between mt-6">
          {["Deliver", "Pick Up"].map((type) => (
            <TouchableOpacity
              key={type}
              onPress={() => setDeliveryType(type as "Deliver" | "Pick Up")}
              className={`flex-1 mx-1 py-2 rounded-full ${
                deliveryType === type ? "bg-[#C67C4E]" : "bg-[#2C2C2C]"
              }`}
            >
              <Text className="text-white text-center text-sm">{type}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Address Section */}
        <Text className="text-white text-base font-semibold mb-2 mt-6">Delivery Address</Text>
        <View className="bg-[#1f1f1f] rounded-xl p-4 mb-4">
          <Text className="text-white text-sm mb-2">
            Joe Hurrie{"\n"}Kilimani , 14 Argwings Kodhek Rd
          </Text>
          <View className="flex-row justify-between">
            <TouchableOpacity>
              <Text className="text-[#C67C4E] text-sm">Edit Address</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text className="text-[#C67C4E] text-sm">Add Note</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        

        {/* Discount Card */}
        

        


        {/* Price Breakdown */}
        <Text className="text-white text-base font-semibold mb-2">Summary</Text>
        <View className="bg-[#1f1f1f] rounded-xl p-4 mb-6">
          <View className="flex-row justify-between mb-2">
            <Text className="text-white text-sm">Item Price</Text>
            <Text className="text-white text-sm">$4.53</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-white text-sm">Delivery Fee</Text>
            <View className="flex-row items-center">
              <Text className="text-gray-500 text-sm line-through mr-2">$2.20</Text>
              <Text className="text-white text-sm">$1.00</Text>
            </View>
          </View>
        </View>
        <View className="bg-[#2C2C2C] rounded-xl p-4 mb-4">
          <Text className="text-white text-sm">🎁 10% Discount Aplied</Text>
        </View>
        {/* Payment Method */}
        <Text className="text-white text-base font-semibold mb-2">Payment Method</Text>
        <View className="bg-[#1f1f1f] rounded-xl p-4 mb-4 flex-row justify-between items-center">
          <Text className="text-white text-sm">CashWallet</Text>
          <Text className="text-gray-400 text-sm">Balance: $8.83</Text>
        </View>

        {/* Order Button */}
        <TouchableOpacity
          className="bg-[#C67C4E] py-4 rounded-xl mb-4"
          onPress={() => {
            alert('Order placed!');
          }}
        >
          <Text className="text-white text-center text-lg font-semibold">Order</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
