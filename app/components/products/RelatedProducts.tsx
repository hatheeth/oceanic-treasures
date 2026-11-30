// app/components/products/RelatedProducts.tsx
import Link from "next/link";
import { Product } from "@/app/products/data";
import ProductCard from "@/app/components/home/ProductCard"; // Reusing your existing card!

interface RelatedProductsProps {
  currentProduct: Product;
  allProducts: Product[];
}

export default function RelatedProducts({ currentProduct, allProducts }: RelatedProductsProps) {
  // 1. Filter out the current product and grab 3 random items
  const related = allProducts
    .filter((p) => p.id !== currentProduct.id) // Don't show the product we are currently viewing
    .slice(0, 3); // Limit to 3 items to match the design

  // If there are no other products in the database, don't render the section
  if (related.length === 0) return null;

  return (
    <section className="w-full bg-[#F9F7F2] py-20 px-6 lg:px-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-3xl lg:text-4xl font-serif text-[#173F40] mb-2">
              Complete your coastal corner
            </h2>
            <p className="text-sm text-gray-500">
              A few lovely things to keep it company.
            </p>
          </div>
          
          {/* Right side small text */}
          <p className="text-xs text-gray-400">
            Sample assortment & prices
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {related.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
}