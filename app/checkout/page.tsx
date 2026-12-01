// app/checkout/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/app/context/CartContext";
import CheckoutInput from "@/app/components/checkout/CheckoutInput";
import { useRouter } from "next/navigation";
import { mockOrders, Order } from "@/app/orders/data";
import Header from "../components/layout/Header";

export default function CheckoutPage() {
  const { cart, cartSubtotal, cartCount, isLoaded, clearCart } = useCart();
  const router = useRouter();
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apt: "",
    city: "",
    zip: "",
    phone: "",
  });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // 1. Generate the new ID
      const newOrderId = "WOT-" + Math.floor(1000 + Math.random() * 9000);

      // 2. Create the new order object using the current cart and form data
      const newOrder: Order = {
        id: newOrderId,
        date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
        customerName: formData.firstName,
        customerEmail: formData.email,
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          category: item.category,
          finish: item.finish,
          price: item.price,
          quantity: item.quantity,
          image: item.images[0]
        })),
        subtotal: cartSubtotal,
        shipping: 6.00, // Hardcoded for now based on mockup
        tax: cartSubtotal * 0.08, // Mock tax calculation
        total: cartSubtotal + 6.00 + (cartSubtotal * 0.08),
        status: "Confirmed",
        shippingAddress: {
          name: `${formData.firstName} ${formData.lastName}`,
          street: formData.address + (formData.apt ? `, ${formData.apt}` : ""),
          cityStateZip: `${formData.city}, ${formData.zip}`, // Assuming state is in formData or hardcoded
          country: "United States",
        },
        shippingMethod: "Standard delivery",
        estimatedDelivery: "30 Nov - 3 Dec 2024", // Hardcoded for mock
        paymentLast4: "4242", // Mock
      };

      // 3. Add it to the mock database so the confirmation page can find it
      mockOrders.unshift(newOrder);

      // 4. Clear cart and redirect
      clearCart();
      router.push(`/checkout/confirmation/${newOrderId}`);

    } catch (error) {
      console.error("Checkout failed:", error);
      alert("Something went wrong. Please try again.");
      setIsProcessing(false);
    }
  };

  // Prevent hydration mismatch
  if (!isLoaded) return null;

  // If cart is empty
  if (cart.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-6 py-24 text-center min-h-[60vh]">
        <h1 className="text-3xl font-serif text-[#173F40] mb-4">Your bag is empty</h1>
        <Link href="/shop" className="text-[#173F40] underline hover:text-teal-700">
          Return to shop
        </Link>
      </main>
    );
  }

  return (
    <>
    <Header/>
    <main className="w-full bg-[#F9F7F2] min-h-screen py-12 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <div className="text-xs text-gray-500 mb-4 flex gap-2">
            <Link href="/cart" className="hover:text-[#173F40]">Cart</Link>
            <span>/</span>
            <span className="text-[#173F40]">Checkout</span>
            <span>/</span>
            <span className="text-gray-400">Confirmation</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-serif text-[#173F40] mb-2">A little closer to home.</h1>
          <p className="text-sm text-gray-500">Join a few details, and your treasures will be on their way.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

          {/* LEFT SIDE: CHECKOUT FORM */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-10">

            {/* Express Checkout */}
            <div>
              <h2 className="text-sm font-medium text-[#173F40] mb-3">Express checkout</h2>
              <div className="grid grid-cols-2 gap-4">
                <button type="button" className="border border-gray-300 bg-white py-3 rounded-sm flex items-center justify-center hover:bg-gray-50 transition-colors">
                  <span className="font-semibold text-blue-900 italic">PayPal</span>
                </button>
                <button type="button" className="border border-gray-300 bg-white py-3 rounded-sm flex items-center justify-center hover:bg-gray-50 transition-colors">
                  <span className="font-semibold text-black"> Pay</span>
                </button>
              </div>
              <div className="flex items-center gap-4 mt-4">
                <hr className="flex-1 border-gray-300" />
                <span className="text-xs text-gray-400">or continue below</span>
                <hr className="flex-1 border-gray-300" />
              </div>
            </div>

            {/* 01. Contact */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-medium text-[#173F40]"><span className="text-gray-400 mr-2">01</span> Contact</h2>
                <p className="text-xs text-gray-500">Already have an account? <Link href="/login" className="underline text-[#173F40]">Log in</Link></p>
              </div>
              <CheckoutInput
                id="email"
                label="Email address"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <label className="flex items-center gap-2 text-xs text-gray-600 mt-2">
                <input type="checkbox" className="rounded-sm border-gray-300 text-[#173F40] focus:ring-[#173F40]" defaultChecked />
                Keep me up to date with new finds and coastal inspiration.
              </label>
            </div>

            {/* 02. Delivery Address */}
            <div className="flex flex-col gap-4">
              <h2 className="text-sm font-medium text-[#173F40]"><span className="text-gray-400 mr-2">02</span> Delivery address</h2>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-gray-700">Country/Region</label>
                <select className="w-full border border-gray-300 rounded-sm px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#173F40] bg-white">
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>Canada</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <CheckoutInput id="firstName" label="First name" placeholder="Jane" value={formData.firstName} onChange={handleChange} required />
                <CheckoutInput id="lastName" label="Last name" placeholder="Doe" value={formData.lastName} onChange={handleChange} required />
              </div>

              <CheckoutInput id="address" label="Street address" placeholder="123 Coastal Way" value={formData.address} onChange={handleChange} required />
              <CheckoutInput id="apt" label="Apartment, suite, etc." isOptional placeholder="" value={formData.apt} onChange={handleChange} />

              <div className="grid grid-cols-3 gap-4">
                <CheckoutInput id="city" label="City" placeholder="San Diego" value={formData.city} onChange={handleChange} required />
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-gray-700">State</label>
                  <select className="w-full border border-gray-300 rounded-sm px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:border-[#173F40] bg-white">
                    <option>California</option>
                    <option>New York</option>
                  </select>
                </div>
                <CheckoutInput id="zip" label="ZIP code" placeholder="92101" value={formData.zip} onChange={handleChange} required />
              </div>

              <CheckoutInput id="phone" label="Phone (optional)" isOptional placeholder="For delivery updates" value={formData.phone} onChange={handleChange} />
            </div>

            {/* 03. Shipping Method */}
            <div className="flex flex-col gap-4">
              <h2 className="text-sm font-medium text-[#173F40]"><span className="text-gray-400 mr-2">03</span> Shipping method</h2>

              <div className="bg-[#E2EBE9] p-4 rounded-sm text-sm text-[#173F40]">
                Enter your delivery address to see shipping options and rates.
              </div>
            </div>

            {/* 04. Payment */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-medium text-[#173F40]"><span className="text-gray-400 mr-2">04</span> Payment</h2>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3 h-3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                  </svg>
                  All transactions are secure and encrypted.
                </p>
              </div>

              <div className="border border-gray-300 rounded-sm bg-white overflow-hidden">
                <div className="flex border-b border-gray-300">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`flex-1 py-3 text-sm font-medium ${paymentMethod === "card" ? "bg-gray-50 text-[#173F40]" : "text-gray-500 hover:bg-gray-50"}`}
                  >
                    Credit or debit card
                  </button>
                </div>

                {paymentMethod === "card" && (
                  <div className="p-4 flex flex-col gap-4">
                    <CheckoutInput id="cardNumber" label="Card number" placeholder="1234 1234 1234 1234" />
                    <div className="grid grid-cols-2 gap-4">
                      <CheckoutInput id="expiry" label="Expiry date" placeholder="MM / YY" />
                      <CheckoutInput id="cvc" label="Security code" placeholder="CVC" />
                    </div>
                  </div>
                )}
              </div>

              <label className="flex items-center gap-2 text-xs text-gray-600 mt-2">
                <input type="checkbox" className="rounded-sm border-gray-300 text-[#173F40] focus:ring-[#173F40]" />
                Billing address is the same as delivery address.
              </label>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col gap-3 mt-4">
              <button
                type="submit"
                disabled={isProcessing}
                className={`w-full text-white text-sm font-medium py-4 transition-colors flex justify-center items-center gap-2
                  ${isProcessing ? "bg-[#173F40]/70 cursor-not-allowed" : "bg-[#173F40] hover:bg-teal-900"}
                `}
              >
                {isProcessing ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>Review and place order <span aria-hidden="true">&rarr;</span></>
                )}
              </button>
              <p className="text-[10px] text-center text-gray-500">
                Review shipping, taxes, and your final total before placing your order.
              </p>
            </div>

          </form>

          {/* RIGHT SIDE: ORDER SUMMARY */}
          <div className="lg:col-span-5 relative">
            <div className="sticky top-24 bg-[#E2EBE9] p-8 rounded-sm">

              <h2 className="text-2xl font-serif text-[#173F40] mb-6">Your treasures</h2>

              <div className="flex flex-col gap-4 mb-6 border-b border-[#173F40]/10 pb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <div className="relative w-16 h-16 bg-white rounded-sm overflow-hidden flex-shrink-0">
                      <Image src={item.images[0]} alt={item.name} fill className="object-cover" />
                      <span className="absolute top-0 right-0 bg-[#173F40] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-bl-sm">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-serif text-[#173F40]">{item.name}</h3>
                      <p className="text-[10px] text-gray-500">{item.category}</p>
                    </div>
                    <p className="text-sm text-[#173F40]">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  placeholder="Discount code"
                  className="flex-1 border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#173F40] rounded-sm"
                />
                <button type="button" className="bg-white border border-gray-300 px-4 py-2 text-sm font-medium text-[#173F40] hover:bg-gray-50 rounded-sm">
                  Apply
                </button>
              </div>

              <div className="flex flex-col gap-3 text-sm text-gray-600 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-[#173F40]">${cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-[#173F40]">Enter address</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes</span>
                  <span className="text-[#173F40]">Calculated at next step</span>
                </div>
              </div>

              <div className="flex justify-between items-center border-t border-[#173F40]/10 pt-4 mb-2">
                <span className="text-lg font-serif text-[#173F40]">Estimated total</span>
                <span className="text-lg font-medium text-[#173F40]">${cartSubtotal.toFixed(2)}</span>
              </div>
              <p className="text-[10px] text-gray-500 text-right mb-6">
                USD - Shipping and taxes calculated at next step.
              </p>
            </div>

            <div className="mt-12">
              <h3 className="text-lg font-serif text-[#173F40] mb-2">Thoughtfully chosen. Carefully sent.</h3>
              <p className="text-sm text-gray-500 mb-4">
                Every piece is packed by hand and checked before it leaves our studio. Need a hand with your order? We're here to help.
              </p>
              <div className="flex gap-4 text-xs text-[#173F40]">
                <Link href="/contact" className="flex items-center gap-1 underline underline-offset-4 hover:text-teal-700">
                  Contact us <span aria-hidden="true">↗</span>
                </Link>
                <Link href="/shipping" className="flex items-center gap-1 underline underline-offset-4 hover:text-teal-700">
                  Shipping & returns <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

          </div>

        </div>
      </div>
    </main>
    </>
  );
}