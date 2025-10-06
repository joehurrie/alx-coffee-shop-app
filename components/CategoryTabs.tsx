import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function CategoryTabs({
  categories,
  selected,
  onSelect,
}: {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="px-4 py-2"
    >
      {categories.map((cat) => {
        const isSelected = selected === cat;

        return (
          <TouchableOpacity key={cat} onPress={() => onSelect(cat)} className="gap-1">
            <View className="px-4 py-2 rounded-md">
              <Text
                className={`text-lg ${
                  isSelected
                    ? "bg-[#C67C4E] text-white font-bold"
                    : "bg-transparent text-gray-400"
                } px-4 py-2 rounded-md`}
              >
                {cat}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
