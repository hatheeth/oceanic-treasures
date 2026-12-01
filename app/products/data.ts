// app/products/data.ts
export interface Product {
  id: string;           
  slug: string;         
  name: string;
  price: number;
  description: string;
  category: string;     
  finish: string;      
  size: string;
  images: string[];
  inStock: boolean;
  stock: number;
}

export const products: Product[] = [
  {
    id: "prod_001",
    slug: "scallop-shell-dish",
    name: "Scallop shell dish",
    price: 28,
    description: "A little coastal calm for your favourite corner. This shell-shaped ceramic dish keeps rings, trinkets, and tiny treasures beautifully gathered.",
    category: "Ceramic",
    finish: "Soft ivory",
    size: "One size · 16 × 14 × 4 cm",
    images: [
      "/images/shell.jpg",
      "/images/candle2.jpg",
      "/images/shell3.jpg",
    ],
    inStock: true,
    stock: 1,
  },
  {
    id: "prod_002",
    slug: "sea-glass-bud-vase",
    name: "Sea-glass bud vase",
    price: 42,
    description: "A delicate vase made from recycled sea glass, perfect for a single stem or a small sprig of eucalyptus.",
    category: "Glass",
    finish: "Ocean green",
    size: "One size · 18 cm tall",
    images: [
      "/images/vase.jpg",
      "/images/vase1.jpg",
      "/images/vase3.jpg"
    ],
    inStock: true,
    stock: 5,
  },
  {
    id: "prod_003",
    slug: "seahorse-keepsake",
    name: "Seahorse keepsake",
    price: 24,
    description: "A small ceramic seahorse to sit on a shelf or bedside table. A gentle reminder of the ocean.",
    category: "Ceramic",
    finish: "Chalk white",
    size: "One size · 12 cm tall",
    images: [
      "/images/horse.jpg",
      "/images/hores.jpg",
    ],
    inStock: true,
    stock: 5,
  },
  {
    id: "prod_004",
    slug: "shell-candle-holder",
    name: "Shell candle holder",
    price: 32,
    description: "A stoneware shell that cradles a tea light. The warm glow highlights the natural ridges of the shell.",
    category: "Stoneware",
    finish: "Warm sand",
    size: "One size · 10 cm wide",
    images: [
      "/images/candle.jpg",
      "/images/shell2.jpg",
    ],
    inStock: true,
    stock: 5,
  },
];