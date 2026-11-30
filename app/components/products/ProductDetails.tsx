"use client";

import { useState } from "react";
import Link from "next/link"; // Import Link for the delivery info
import { useCart } from "@/app/context/CartContext";

interface Product {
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

export default function ProductDetails({ product }: { product: Product }) {

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleIncrease = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };


  const handleAddToBag = () => {
    addToCart(product, quantity);
    alert(`Added ${quantity} x ${product.name} to your bag!`);
  };

  return (
    <div className="flex flex-col pt-4">


      <h1 className="text-4xl lg:text-5xl font-serif text-[#173F40] mb-3">
        {product.name}
      </h1>

      <p className="text-2xl text-[#173F40] mb-4">${product.price}</p>

      <div className="flex gap-4 text-xs text-gray-500 mb-8">
        <span>No reviews yet</span>
        <button className="underline hover:text-[#173F40]">Write a review</button>
      </div>

      <p className="text-sm text-gray-600 leading-relaxed mb-8">
        {product.description}
      </p>

      <hr className="border-gray-200 mb-6" />

      {/* Finish Selection */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-medium text-gray-700">Finish</span>
          <span className="text-xs text-gray-500">{product.finish}</span>
        </div>
        <button className="border border-[#173F40] px-4 py-2 text-sm text-[#173F40] bg-transparent">
          {product.finish}
        </button>
      </div>

      {/* Size Info */}
      <div className="mb-8 text-sm">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-medium text-gray-700">Size</span>
          <span className="text-xs text-gray-500">{product.size}</span>
        </div>
      </div>
      {product.stock < 5 && (
        <p className="text-xs text-amber-600 mt-2">
          Only {product.stock} left in stock
        </p>
      )}

      <div className="flex gap-4 mb-4">
        <div className="flex items-center border border-gray-300 px-2 w-24 justify-between">
          <button
            onClick={handleDecrease}
            disabled={quantity <= 1}
            className="text-gray-500 hover:text-black disabled:opacity-30 disabled:cursor-not-allowed"
          >
            -
          </button>
          <span className="text-sm">{quantity}</span>
          <button
            onClick={handleIncrease}
            disabled={quantity >= product.stock} // <-- Disable at max stock
            className="text-gray-500 hover:text-black disabled:opacity-30 disabled:cursor-not-allowed"
          >
            +
          </button>


        </div>

        <button
          onClick={handleAddToBag}
          className="flex-1 bg-[#173F40] text-white text-sm font-medium py-3 hover:bg-teal-900 transition-colors"
        >
          Add to bag
        </button>
      </div>

      <button className="w-full border border-gray-300 text-[#173F40] text-sm font-medium py-3 hover:border-[#173F40] transition-colors mb-6">
        Buy now
      </button>

      <p className="text-xs text-gray-500 mb-8">
        Availability and final total confirmed at checkout.
      </p>

      <hr className="border-gray-200 mb-8" />

      {/* --- NEW DELIVERY & RETURNS SECTION --- */}
      <div className="flex flex-col gap-4">

        {/* Header and Description */}
        <div>
          <h3 className="text-sm font-medium text-[#173F40] mb-2">
            Delivery & returns
          </h3>
          <p className="text-xs text-gray-500 leading-relaxed max-w-sm">
            Shipping calculated at checkout. Review delivery options
            and the return policy before placing your order.
          </p>
        </div>

        {/* Links Row */}
        <div className="flex justify-between items-center mt-2 w-full max-w-md">

          {/* Left Link: Delivery info */}
          <Link
            href="/delivery"
            className="group flex items-center gap-2 text-xs font-medium text-[#173F40] hover:text-teal-700 transition-colors"
          >
            Delivery information
            {/* Arrow Up-Right Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </Link>


          <button className="group flex items-center gap-2 text-xs font-medium text-[#173F40] hover:text-teal-700 transition-colors">
            Care & handling
            {/* Arrow Down Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3 group-hover:translate-y-0.5 transition-transform">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
            </svg>
          </button>

        </div>
      </div>

    </div>
  );
}