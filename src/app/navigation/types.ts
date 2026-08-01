import type {NavigatorScreenParams} from '@react-navigation/native';

export type AuthStackParamList = {
  Splash: undefined;
  Login: undefined;
  Register: undefined;
  OTP: {email: string};
  ForgotPassword: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  ProductList: {categoryId?: string; query?: string; title?: string};
  ProductDetails: {productId: string};
  VendorStore: {vendorId: string};
  Search: undefined;
};

export type CategoriesStackParamList = {
  Categories: undefined;
  ProductList: {categoryId: string; title?: string};
  ProductDetails: {productId: string};
};

export type CartStackParamList = {
  Cart: undefined;
  Checkout: undefined;
  Payment: undefined;
  OrderConfirmation: {orderNumber: string};
};

export type OrdersStackParamList = {
  OrderHistory: undefined;
  OrderDetails: {orderId: string};
  Tracking: {orderId: string};
};

export type AccountStackParamList = {
  Profile: undefined;
  Addresses: undefined;
  Wallet: undefined;
  Notifications: undefined;
  Settings: undefined;
  Wishlist: undefined;
};

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  CategoriesTab: NavigatorScreenParams<CategoriesStackParamList>;
  CartTab: NavigatorScreenParams<CartStackParamList>;
  OrdersTab: NavigatorScreenParams<OrdersStackParamList>;
  AccountTab: NavigatorScreenParams<AccountStackParamList>;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
