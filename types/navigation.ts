export type ProductType = {
  name: string;
  rating: number;
  price: number;
  image: any;
  description: string;
};

export type RootStackParamList = {
  Home: undefined;
  Product: { product: ProductType };
};
