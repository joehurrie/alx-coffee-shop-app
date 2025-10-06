import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";

export default function CoffeeCard({
  name,
  rating,
  price,
  image,
  onAdd,
  onPress,
}: {
  name: string;
  rating: number;
  price: number;
  image: any;
  onAdd: () => void;
  onPress: () => void;
}) {
  const router = useRouter();

  const imageKey = name.replace(/\s+/g, "").toLowerCase();

  return (
    <TouchableOpacity
      onPress={() =>
        router.push({
          pathname: "/screens/home/product",
          params: {
            name,
            rating: rating.toString(),
            price: price.toString(),
            description: "A rich and creamy espresso-based drink with velvety steamed milk.",
            imageKey,
          },
        })
      }
      className="bg-[#1f1f1f] rounded-xl p-3"
    >
      <View className="relative">
        <Image source={image} className="w-full h-40 rounded-md" resizeMode="cover" />
        <View className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded-full">
          <Text className="text-yellow-400 text-xs font-semibold">⭐ {rating}</Text>
        </View>
      </View>
      <Text className="text-white text-lg font-semibold mt-3">{name}</Text>
      <View className="flex-row items-center justify-between mt-2">
        <Text className="text-white text-base font-bold">${price.toFixed(2)}</Text>
        <TouchableOpacity onPress={onAdd} className="bg-white px-4 py-2 rounded-full">
          <Text className="text-black font-semibold text-sm">Add</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}
