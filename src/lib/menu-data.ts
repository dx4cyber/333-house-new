export type MenuItem = { name: string; price: number };
export type MenuGroup = { title?: string; items: MenuItem[] };
export type MenuCategory = { id: string; label: string; groups: MenuGroup[] };

export const menu: MenuCategory[] = [
  {
    id: "minuman",
    label: "Minuman",
    groups: [
      {
        title: "Coffee & Latte",
        items: [
          { name: "Americano", price: 18 },
          { name: "Cappuccino", price: 20 },
          { name: "Coffee Latte", price: 20 },
          { name: "Coffee Hazelnut", price: 22 },
          { name: "Coffee Caramel", price: 22 },
          { name: "Coffee Rhum", price: 22 },
          { name: "Coffee Palm Sugar", price: 22 },
          { name: "Chocolate", price: 20 },
          { name: "Taro Latte", price: 20 },
          { name: "Matcha Latte", price: 20 },
          { name: "Red Velvet", price: 20 },
        ],
      },
      {
        title: "Mocktails & Refreshers",
        items: [
          { name: "Red Splash", price: 25 },
          { name: "Sunrise Splash", price: 25 },
          { name: "Levy Cip", price: 25 },
          { name: "Matcha Mood", price: 25 },
          { name: "Black Tropical", price: 25 },
          { name: "Zencha Fresh", price: 25 },
        ],
      },
      {
        title: "Tea",
        items: [
          { name: "Lemon Tea", price: 18 },
          { name: "Lychee Tea", price: 18 },
        ],
      },
    ],
  },
  {
    id: "snack",
    label: "Snack",
    groups: [
      {
        items: [
          { name: "French Fries", price: 15 },
          { name: "Cireng", price: 15 },
          { name: "Tahu Walik", price: 15 },
          { name: "Sosis", price: 15 },
          { name: "Chicken Wings", price: 15 },
          { name: "Platter", price: 20 },
        ],
      },
    ],
  },
  {
    id: "makanan",
    label: "Makanan",
    groups: [
      {
        items: [
          { name: "Chicken Salted Egg", price: 25 },
          { name: "Chicken Salt Chili", price: 25 },
          { name: "Aglio Olio", price: 25 },
        ],
      },
    ],
  },
];

export const formatPrice = (p: number) => `Rp ${p}K`;
