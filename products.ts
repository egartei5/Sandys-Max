export interface ProductVariant {
  color: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  variants: ProductVariant[];
  category: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "New Fashion Styled Square Bag",
    price: 17.99,
    category: "Shoulder Bags",
    variants: [
      { color: "Black and Beige", image: "https://ext.same-assets.com/1968672407/4139537416.jpeg" },
      { color: "Brown", image: "https://ext.same-assets.com/1968672407/2663410980.jpeg" },
      { color: "Brown with Black Straps", image: "https://ext.same-assets.com/1968672407/3866887421.jpeg" },
    ],
  },
  {
    id: "2",
    name: "Fashion Box Bags PU Handbags",
    price: 13.99,
    category: "Handbags",
    variants: [
      { color: "White", image: "https://ext.same-assets.com/1968672407/3740111886.jpeg" },
      { color: "Khaki", image: "https://ext.same-assets.com/1968672407/3788409069.jpeg" },
      { color: "Brown", image: "https://ext.same-assets.com/1968672407/713309185.jpeg" },
      { color: "Green", image: "https://ext.same-assets.com/1968672407/2284008626.jpeg" },
      { color: "Rose Red", image: "https://ext.same-assets.com/1968672407/772414374.jpeg" },
      { color: "Blue", image: "https://ext.same-assets.com/1968672407/1943255715.jpeg" },
      { color: "Black", image: "https://ext.same-assets.com/1968672407/1476521032.jpeg" },
    ],
  },
  {
    id: "3",
    name: "PU Chest Bag with USB",
    price: 10.99,
    category: "Chest Bags",
    variants: [
      { color: "Black", image: "https://ext.same-assets.com/1968672407/1476521032.jpeg" },
      { color: "Grey & Brown", image: "https://ext.same-assets.com/1968672407/203060774.jpeg" },
      { color: "Black & Brown", image: "https://ext.same-assets.com/1968672407/1476521032.jpeg" },
      { color: "Blue & Brown", image: "https://ext.same-assets.com/1968672407/1417358152.jpeg" },
    ],
  },
  {
    id: "4",
    name: "Triangle Shaped High Quality Bags",
    price: 13.52,
    category: "Fashion Bags",
    variants: [
      { color: "Yellow", image: "https://ext.same-assets.com/1968672407/1350566079.jpeg" },
      { color: "Brown", image: "https://ext.same-assets.com/1968672407/764314490.jpeg" },
      { color: "Blue & Pink", image: "https://ext.same-assets.com/1968672407/3790707066.jpeg" },
      { color: "Red", image: "https://ext.same-assets.com/1968672407/1940178543.jpeg" },
      { color: "Pink & Red", image: "https://ext.same-assets.com/1968672407/1421067802.jpeg" },
      { color: "Black", image: "https://ext.same-assets.com/1968672407/1829735207.jpeg" },
    ],
  },
  {
    id: "5",
    name: "Kalanta OEM Genuine Leather Ladies Purses",
    price: 26.78,
    category: "Leather Purses",
    variants: [
      { color: "Red", image: "https://ext.same-assets.com/1968672407/991066810.jpeg" },
      { color: "Beige", image: "https://ext.same-assets.com/1968672407/4180232851.jpeg" },
      { color: "Black", image: "https://ext.same-assets.com/1968672407/526196752.jpeg" },
    ],
  },
  {
    id: "6",
    name: "Fashion Shoulder Phone Bag 2024",
    price: 14.92,
    category: "Shoulder Bags",
    variants: [
      { color: "Red", image: "https://ext.same-assets.com/1968672407/2016456725.jpeg" },
      { color: "Brown", image: "https://ext.same-assets.com/1968672407/853447704.jpeg" },
      { color: "Khaki", image: "https://ext.same-assets.com/1968672407/4132912223.jpeg" },
      { color: "Black", image: "https://ext.same-assets.com/1968672407/3540677593.jpeg" },
    ],
  },
];
