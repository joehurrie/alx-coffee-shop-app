import CategoryTabs from "@/components/CategoryTabs";
import CoffeeCard from "@/components/CoffeeCard";
import HeaderBar from "@/components/Header";
import { Link } from "expo-router";
import { useState } from "react";
import { Dimensions, FlatList, Image, TouchableOpacity, View } from "react-native";
import * as Animatable from "react-native-animatable";



const { height } = Dimensions.get("window");

const HEADER_HEIGHT = height * 0.25;
const BANNER_HEIGHT = height * 0.15;

const categories = ["All", "Mocha", "White", "Espresso", "Latte"];

const coffeeData = [
 
  {
    name: "Flat White",
    rating: 5.0,
    price: 3.53,
    image: require("@/assets/images/flatwhite.jpg"),
    category: "White",
    description: "A velvety microfoam milk coffee with a strong espresso flavor.",
  },
  {
    name: "Espresso",
    rating: 4.8,
    price: 2.99,
    image: require("@/assets/images/espresso.jpg"),
    category: "Espresso",
    description: "A strong and bold coffee shot served without milk.",
  },
  {
    name: "Latte",
    rating: 4.9,
    price: 3.99,
    image: require("@/assets/images/late.jpg"),
    category: "Latte",
    description: "A chocolate-infused espresso drink with steamed milk.",
  },
  {
    name: "Espresso",
    rating: 4.8,
    price: 2.99,
    image: require("@/assets/images/espresso.jpg"),
    category: "Espresso",
    description: "A strong and bold coffee shot served without milk.",
  },
  {
    name: "Caffe Mocha",
    rating: 5.0,
    price: 4.53,
    image: require("@/assets/images/mocha.jpg"),
    category: "Mocha",
    description: "A rich and creamy espresso-based drink with velvety steamed milk.",
  },
];

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  

  const filteredCoffee =
    selectedCategory === "All"
      ? coffeeData
      : coffeeData.filter((item) => item.category === selectedCategory);

  return (
    <View className="flex-1 bg-black">
      {/* Header */}
      <View className="pt-16" style={{ height: HEADER_HEIGHT }}>
       <HeaderBar location="Nairobi, Kenya" />
    </View>
      


      {/* Banner */}
      <View style={{ height: BANNER_HEIGHT }} className="px-4 mb-2">
        <Image
          source={require("@/assets/images/cofeecup.jpg")}
          className="w-full h-full rounded-xl"
          resizeMode="cover"
        />
      </View>

      {/* Category Tabs */}
      <View className="mb-2">
        <CategoryTabs
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </View>

      {/* Coffee Grid */}
      <View className="flex-1">
        <FlatList
          data={filteredCoffee}
          numColumns={2}
          keyExtractor={(item) => item.name}
          columnWrapperStyle={{ justifyContent: "space-between", paddingHorizontal: 16 }}
          contentContainerStyle={{ paddingBottom: 16 }}
          renderItem={({ item, index }) => (
  <Animatable.View
    animation="fadeInUp"
    duration={600}
    delay={index * 100}
    style={{ width: "48%", marginBottom: 16 }}
  >
    <Link
      href={{
        pathname: "/screens/home/product",
        params: {
          name: item.name,
          rating: item.rating.toString(),
          price: item.price.toString(),
          description: item.description,
          imageKey: item.name.replace(/\s+/g, "").toLowerCase(),
        },
      }}
      asChild
    >
      <TouchableOpacity>
        <CoffeeCard {...item} onAdd={() => {}} onPress={() => {}} />
      </TouchableOpacity>
    </Link>
  </Animatable.View>
)}

        />
      </View>
    </View>
  );
}
