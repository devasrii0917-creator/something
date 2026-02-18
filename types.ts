
export type Category = 'All' | 'Cakes' | 'Cookies' | 'Pastries' | 'Cupcakes';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  image: string;
  discount?: number;
  rating: number;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}
