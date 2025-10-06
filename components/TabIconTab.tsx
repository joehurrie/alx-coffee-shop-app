import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

type Props = {
  routeName: string;
  color: string;
  size: number;
  focused: boolean;
};

export default function TabIcon({ routeName, color, size, focused }: Props) {
  let iconName: 
    | "home"
    | "home-outline"
    | "bicycle"
    | "bicycle-outline"
    | "receipt"
    | "receipt-outline"
    | "cafe"
    | "cafe-outline"
    | "ellipse"
    | "ellipse-outline" = "ellipse";
  switch (routeName) {
    case "home/home":
      iconName = focused ? "home" : "home-outline";
      break;
    case "home/delivery":
      iconName = focused ? "bicycle" : "bicycle-outline";
      break;
    case "home/order":
      iconName = focused ? "receipt" : "receipt-outline";
      break;
    case "home/product":
      iconName = focused ? "cafe" : "cafe-outline";
      break;
    default:
      iconName = focused ? "ellipse" : "ellipse-outline";
      break;
  }

  const iconSize = focused ? size + 8 : size;

  return (
    <View style={{ justifyContent: 'center', alignItems: 'center', height: 32 }}>
      <Ionicons name={iconName} size={iconSize} color={color} />
    </View>
  );
}
