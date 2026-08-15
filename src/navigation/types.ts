import { Gender } from '../types/product';

export type RootStackParamList = {
  Login: undefined;
  Main: undefined;
  ProductDetail: { productId: number };
};

export type MainTabParamList = {
  Masculino: { gender: Gender };
  Feminino: { gender: Gender };
};
