import { Image, View } from "react-native";

export default function PromoBanner({ image }: { image: any }) {
  return (
    <View className="px-4 py-4">
      <Image source={image} className="w-full h-40 rounded-xl" resizeMode="cover" />
    </View>
  );
}
