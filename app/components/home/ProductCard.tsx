// app/components/home/ProductCard.tsx
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/app/products/data"; // Import the actual interface from data.ts

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}/${product.id}`} className="group flex flex-col">
      
      {/* Image Container */}
      <div className="relative w-full aspect-[4/5] bg-[#F4EFE6] overflow-hidden mb-4 rounded-sm">
        <Image
          src={product.images[0]} // Use the first image from the array
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-grow">
        {/* Title */}
        <h3 className="text-lg font-medium text-[#173F40] mb-1 group-hover:text-teal-700 transition-colors">
          {product.name}
        </h3>
        
        {/* Subtitle (Category & Finish) */}
        <p className="text-xs text-gray-500 mb-3">
          {product.category} &middot; {product.finish} {/* Replaced color with finish */}
        </p>
        
        {/* Price */}
        <p className="text-sm font-medium text-[#173F40] mt-auto">
          ${product.price}
        </p>
      </div>

    </Link>
  );
}