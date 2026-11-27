// components/home/ProductGrid.tsx
import Link from "next/link";
import ProductCard, { Product } from "./ProductCard";

// 2. Mock data 
const mockProducts: Product[] = [
  {
    id: "1",
    name: "Scallop shell dish",
    category: "Ceramic",
    color: "soft ivory",
    price: 28,
    imageUrl: "/images/shell.jpg",  
    href: "/products/scallop-shell-dish",
  },
  {
    id: "2",
    name: "Sea-glass bud vase",
    category: "Glass",
    color: "ocean green",
    price: 42,
    imageUrl: "/images/vase.jpg",
    href: "/products/sea-glass-vase",
  },
  {
    id: "3",
    name: "Seahorse keepsake",
    category: "Ceramic",
    color: "chalk white",
    price: 24,
    imageUrl: "/images/horse.jpg",
    href: "/products/seahorse-keepsake",
  },
  {
    id: "4",
    name: "Shell candle holder",
    category: "Stoneware",
    color: "warm sand",
    price: 32,
    imageUrl: "/images/candle.jpg",
    href: "/products/shell-candle-holder",
  },
];

export default function ProductGrid() {
  return (
    <section className="w-full bg-[#F9F7F2] py-16 px-6 lg:px-12">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <h2 className="text-3xl lg:text-4xl font-serif text-[#173F40] mb-2">
            Little treasures, big character
          </h2>
          <p className="text-sm text-gray-500">
            A few sea-inspired finds to make a space your own.
          </p>
        </div>
        
        {/* Shop All Link */}
        <Link 
          href="/shop" 
          className="group flex items-center gap-2 text-sm text-[#173F40] hover:text-teal-700 transition-colors w-fit"
        >
          Shop all pieces
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
          </svg>
        </Link>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      

    </section>
  );
}