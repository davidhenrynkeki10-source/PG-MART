import type { IconComponent } from "@/components/icons";
import {
  Apple,
  Beef,
  CakeSlice,
  Coffee,
  Croissant,
  Drumstick,
  Milk,
  Pill,
  ShoppingBasket,
  Soup,
  Store,
  Utensils,
} from "@/components/icons";

export type ShopCategory = {
  name: string;
  description: string;
  icon: IconComponent;
};

export type DemoShop = {
  id: string;
  name: string;
  category: string;
  description: string;
  estimatedDelivery: string;
  status: "Open" | "Closed";
  minimumOrder: string;
  rating: string;
  accent: string;
};

export type DemoProduct = {
  id: string;
  name: string;
  shop: string;
  category: string;
  description: string;
  price: string;
  available: boolean;
  icon: IconComponent;
  accent: string;
};

export const shopCategories: ShopCategory[] = [
  { name: "Supermarkets", description: "Groceries, household items, and pantry restocks.", icon: ShoppingBasket },
  { name: "Restaurants", description: "Cooked meals from trusted neighbourhood kitchens.", icon: Utensils },
  { name: "Fast Food", description: "Quick bites, grills, pastries, and everyday cravings.", icon: Drumstick },
  { name: "Pharmacies", description: "Health essentials and approved pharmacy products.", icon: Pill },
  { name: "Provision Stores", description: "Local staples, toiletries, snacks, and drinks.", icon: Store },
  { name: "Bakeries", description: "Fresh bread, cakes, pastries, and breakfast picks.", icon: Croissant },
  { name: "Fruit & Veg", description: "Fresh produce for healthy home cooking.", icon: Apple },
  { name: "Beverages", description: "Water, juice, soft drinks, coffee, and party packs.", icon: Coffee },
];

export const featuredShops: DemoShop[] = [
  {
    id: "freshmart",
    name: "FreshMart Grocers",
    category: "Supermarkets",
    description: "Daily groceries, fresh produce, and family essentials delivered fast.",
    estimatedDelivery: "15-25 min",
    status: "Open",
    minimumOrder: "₦3,000",
    rating: "4.8",
    accent: "bg-orange-50",
  },
  {
    id: "mamas-kitchen",
    name: "Mama's Kitchen",
    category: "Restaurants",
    description: "Homestyle meals, soups, rice bowls, and weekend specials.",
    estimatedDelivery: "25-35 min",
    status: "Open",
    minimumOrder: "₦2,500",
    rating: "4.7",
    accent: "bg-amber-50",
  },
  {
    id: "pg-pharmacy",
    name: "PG Pharmacy",
    category: "Pharmacies",
    description: "Wellness products, baby care, first aid, and personal care items.",
    estimatedDelivery: "10-20 min",
    status: "Open",
    minimumOrder: "₦1,500",
    rating: "4.9",
    accent: "bg-emerald-50",
  },
];

export const popularProducts: DemoProduct[] = [
  {
    id: "tomatoes-basket",
    name: "Fresh Tomato Basket",
    shop: "FreshMart Grocers",
    category: "Fruit & Veg",
    description: "Firm red tomatoes selected for sauces and stews.",
    price: "₦2,200",
    available: true,
    icon: Apple,
    accent: "bg-red-50 text-red-600",
  },
  {
    id: "jollof-pack",
    name: "Party Jollof Pack",
    shop: "Mama's Kitchen",
    category: "Restaurants",
    description: "Smoky jollof rice with chicken and plantain.",
    price: "₦3,500",
    available: true,
    icon: Soup,
    accent: "bg-orange-50 text-[#F15A24]",
  },
  {
    id: "whole-wheat-bread",
    name: "Whole Wheat Bread",
    shop: "Estate Bakery",
    category: "Bakeries",
    description: "Fresh loaf baked for breakfast and sandwiches.",
    price: "₦1,800",
    available: true,
    icon: CakeSlice,
    accent: "bg-yellow-50 text-yellow-700",
  },
  {
    id: "family-milk",
    name: "Family Milk Carton",
    shop: "Provision Hub",
    category: "Provision Stores",
    description: "Creamy milk for cereals, tea, and baking.",
    price: "₦4,100",
    available: true,
    icon: Milk,
    accent: "bg-sky-50 text-sky-700",
  },
  {
    id: "grilled-chicken",
    name: "Grilled Chicken Bowl",
    shop: "QuickBite Grill",
    category: "Fast Food",
    description: "Char-grilled chicken, fries, and house sauce.",
    price: "₦4,800",
    available: false,
    icon: Beef,
    accent: "bg-stone-100 text-stone-700",
  },
];

export const demoNotice =
  "Demo marketplace data is for development only. Real orders, payments, vendors, and inventory will come from Supabase.";
