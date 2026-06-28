
export type Category = 'CCTV' | 'DVR/NVR' | 'Fire Alarm' | 'Video Door Phone' | 'Installation' | 'Biometrics';

export interface Product {
  id: string;
  brand: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  rating: number;
  reviewsCount: number;
  isService?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface UserState {
  cart: CartItem[];
  searchQuery: string;
  selectedCategory: Category | 'All';
}
