
import { Product, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Classic Strawberry Shortcake",
    price: 32.00,
    category: "Cakes",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&q=80&w=800",
    discount: 10,
    rating: 4.8,
    description: "Light sponge cake with fresh strawberries and whipped cream."
  },
  {
    id: 2,
    name: "Dark Chocolate Croissant",
    price: 4.50,
    category: "Pastries",
    image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&q=80&w=800",
    rating: 4.9,
    description: "Flaky, buttery layers filled with premium dark chocolate."
  },
  {
    id: 3,
    name: "Velvet Vanilla Cupcake",
    price: 3.75,
    category: "Cupcakes",
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&q=80&w=800",
    discount: 5,
    rating: 4.7,
    description: "Classic vanilla cupcake with silky smooth buttercream frosting."
  },
  {
    id: 4,
    name: "Macadamia White Choc Cookie",
    price: 2.50,
    category: "Cookies",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&q=80&w=800",
    rating: 4.6,
    description: "Crunchy macadamia nuts paired with sweet white chocolate chips."
  },
  {
    id: 5,
    name: "Tiramisu Signature Cake",
    price: 45.00,
    category: "Cakes",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=800",
    rating: 5.0,
    description: "Espresso-soaked ladyfingers with rich mascarpone cream."
  },
  {
    id: 6,
    name: "Lemon Raspberry Tart",
    price: 6.00,
    category: "Pastries",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=800",
    rating: 4.8,
    description: "Zesty lemon curd topped with fresh raspberries on a shortcrust base."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Food Blogger",
    content: "The best croissants I've had outside of Paris. The layers are absolutely divine!",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Regular Customer",
    content: "Their custom cakes made my daughter's birthday truly special. Not just beautiful, but delicious!",
    avatar: "https://i.pravatar.cc/150?u=michael"
  },
  {
    id: 3,
    name: "Emma Watson",
    role: "Pastry Enthusiast",
    content: "The attention to detail in every cookie and pastry is evident. Crumb & Co. is my happy place.",
    avatar: "https://i.pravatar.cc/150?u=emma"
  }
];

export const CATEGORIES: { label: string; icon: string }[] = [
  { label: 'Cakes', icon: '🍰' },
  { label: 'Cookies', icon: '🍪' },
  { label: 'Pastries', icon: '🥐' },
  { label: 'Cupcakes', icon: '🧁' },
  { label: 'Bread', icon: '🥖' },
];
