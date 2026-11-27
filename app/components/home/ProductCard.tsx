// components/home/ProductCard.tsx
import Image from "next/image";
import Link from "next/link";

// 1. Define the shape of your product data (matches a typical backend response)
export interface Product {
  id: string;
  name: string;
  category: string; // e.g., "Ceramic"
  color: string;    // e.g., "soft ivory"
  price: number;
  imageUrl: string;
  href: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={product.href} className="group flex flex-col">
      
      {/* Image Container */}
      <div className="relative w-full aspect-[4/5] bg-gray-200 overflow-hidden mb-4 rounded-sm">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-grow">
        {/* Title */}
        <h3 className="text-lg font-medium text-[#173F40] mb-1 group-hover:text-teal-700 transition-colors">
          {product.name}
        </h3>
        
        {/* Subtitle (Category & Color) */}
        <p className="text-xs text-gray-500 mb-3">
          {product.category} &middot; {product.color}
        </p>
        
        {/* Price */}
        <p className="text-sm font-medium text-[#173F40] mt-auto">
          ${product.price}
        </p>
      </div>

    </Link>
  );
}