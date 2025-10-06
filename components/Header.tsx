import { FontAwesome } from "@expo/vector-icons";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function HeaderBar({ location }: { location: string }) {
  return (
    <View className="px-4 pt-6">
      {/* Location Label */}
      <Text className="text-white text-lg font-semibold mb-2">{location}</Text>
      <Text className="text-gray-400 text-sm mb-4">Find your perfect brew</Text>

      {/* Search + Filter Row */}
      <View className="flex-row items-center gap-3">
        {/* Search Bar */}
        <View className="flex-row items-center bg-[#1f1f1f] rounded-md px-4 py-2 flex-[0.75]">
          <FontAwesome name="search" size={16} color="#ccc" className="mr-2" />
          <TextInput
            placeholder="Search coffee"
            placeholderTextColor="#ccc"
            className="text-white flex-1"
          />
        </View>

        {/* Filter Button */}
        <TouchableOpacity className="bg-[#C67C4E] p-5 rounded-md flex-[0.25] items-center justify-center">
          <FontAwesome name="sliders" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
