"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "@/app/products/data";

// 1. Define what a Cart Item looks like
export interface CartItem extends Product {
    quantity: number;
}

// 2. Define the Context shape
interface CartContextType {
    cart: CartItem[];
    addToCart: (product: Product, quantity: number) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    cartSubtotal: number;
    cartCount: number;
    isLoaded: boolean;
    clearCart: () => void;

}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const clearCart = () => {
        setCart([]);
    };

    useEffect(() => {
        try {
            const savedCart = localStorage.getItem("oceanic-cart");
            if (savedCart) {
                setCart(JSON.parse(savedCart));
            }
        } catch (error) {
            console.error("Failed to load cart from localStorage:", error);
        } finally {
            setIsLoaded(true);
        }
    }, []);



    useEffect(() => {
        // Only save if we've finished loading (prevents overwriting with empty array on first render)
        if (isLoaded) {
            try {
                localStorage.setItem("oceanic-cart", JSON.stringify(cart));
            } catch (error) {
                console.error("Failed to save cart to localStorage:", error);
            }
        }
    }, [cart, isLoaded]);
    // Add to cart logic
    const addToCart = (product: Product, quantity: number) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.id === product.id);

            if (existing) {
                // Don't let the total quantity exceed stock
                const newQuantity = Math.min(existing.quantity + quantity, product.stock);
                return prev.map((item) =>
                    item.id === product.id ? { ...item, quantity: newQuantity } : item
                );
            }

            // For new items, clamp to stock
            const safeQuantity = Math.min(quantity, product.stock);
            return [...prev, { ...product, quantity: safeQuantity }];
        });
    };

    // Remove from cart
    const removeFromCart = (productId: string) => {
        setCart((prev) => prev.filter((item) => item.id !== productId));
    };

    // Update quantity directly
    const updateQuantity = (productId: string, quantity: number) => {
        if (quantity < 1) return;

        setCart((prev) =>
            prev.map((item) => {
                if (item.id === productId) {
                    // Clamp to stock
                    const safeQuantity = Math.min(quantity, item.stock);
                    return { ...item, quantity: safeQuantity };
                }
                return item;
            })
        );
    };

    // Calculate totals
    const cartSubtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, cartSubtotal, cartCount, isLoaded, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used within a CartProvider");
    return context;
}