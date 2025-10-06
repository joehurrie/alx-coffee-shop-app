import { useRouter } from "expo-router";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";


const { height } = Dimensions.get("window");
export const options = {
  headerShown: false,
};


export default function Index() {
  const router = useRouter();

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-black">
        <View className="flex-1 grid grid-rows-[auto_1fr_auto] pt-6">
          {/* Image Section */}
          <View
            style={{ height: height * 0.5 }}
            className="w-full items-center justify-center"
          >
            <Image
              source={require("@/assets/images/bg.png")}
              resizeMode="stretch"
              className="w-full h-full mt-10 px-0"
            />
          </View>

          {/* Text Section */}
          <View
            style={{ height: height * 0.3 }}
            className="px-6 justify-between py-4 -mt-10"
          >
            {/* Headline */}
            <View>
              <Text className="text-white font-light text-[42px] text-center -mb-1">
                Fall in love with
              </Text>
              <Text className="text-white font-light text-[42px] text-center -mb-1">
                Coffee in Blissful
              </Text>
              <Text className="text-white font-light text-[42px] text-center -mb-1">
                Delight!
              </Text>
            </View>

            {/* Description */}
            <View>
              <Text className="text-white text-[16px] font-light text-center leading-relaxed mt-2">
                Welcome to our cozy coffee corner, where every cup is a delight for you.
              </Text>
            </View>
          </View>

          {/* Button Section */}
          <View className="items-center py-6">
            <TouchableOpacity
              className="bg-[#C67C4E] rounded-md px-8 py-2 w-full max-w-md"
              onPress={() => router.push("/screens/home/home")}> 
              <Text className="text-white text-[18px] font-light text-center">
                Get Started
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
