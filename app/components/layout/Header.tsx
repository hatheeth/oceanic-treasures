"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/app/context/CartContext";
import { useAuth } from "@/app/context/authContext";

export default function Header() {
  const { user } = useAuth();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, isLoaded } = useCart();


  return (
    <header className="w-full bg-[#F9F7F2] border-b border-gray-200 py-5 px-6 lg:px-12 flex items-center justify-between relative z-50">

      {/* 1. Left Side: Mobile Menu Button + Logo */}
      <div className="flex items-center gap-4">

        {/* Hamburger Button (Visible only on mobile) */}
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="lg:hidden text-[#173F40] hover:text-teal-700 transition-colors"
          aria-label="Open menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>

        {/* Logo */}
        <Link href="/" className="text-2xl lg:text-3xl font-serif text-[#173F40] font-semibold tracking-tight">
          Oceanic Treasures
        </Link>
      </div>

      {/* 2. Desktop Navigation Links */}
      <nav className="hidden lg:flex items-center gap-8">
        <Link href="/shop" className="text-sm text-[#173F40] hover:text-[#173F40] transition-colors">
          Shop all
        </Link>
        <Link href="/ornaments" className="text-sm text-[#173F40] hover:text-[#173F40] transition-colors">
          Ornaments
        </Link>
        <Link href="/home-decor" className="text-sm text-[#173F40] hover:text-[#173F40] transition-colors">
          Home décor
        </Link>
        <Link href="/gifts" className="text-sm text-[#173F40] hover:text-[#173F40] transition-colors">
          Gifts
        </Link>
        <Link href="/inspiration" className="text-sm text-[#173F40] hover:text-[#173F40] transition-colors">
          Inspiration
        </Link>
      </nav>

      {/* 3. Utility Icons */}
      <div className="flex items-center gap-5 text-[#173F40]">

        {/* Search Component */}
        <div className="relative flex items-center">
          <div
            className={`absolute right-8 flex items-center transition-all duration-300 ease-in-out origin-right
              ${isSearchOpen ? "w-48 lg:w-64 opacity-100 scale-x-100" : "w-0 opacity-0 scale-x-0 pointer-events-none"}`}
          >
            <input
              type="text"
              placeholder="Search..."
              autoFocus={isSearchOpen}
              onBlur={() => setIsSearchOpen(false)}
              onKeyDown={(e) => { if (e.key === "Escape") setIsSearchOpen(false); }}
              className="w-full bg-[#F9F7F2] border border-[#173F40] rounded-full py-2 pl-9 pr-4 text-sm text-[#173F40] placeholder:text-gray-400 focus:outline-none focus:border-teal-800 focus:ring-1 focus:ring-teal-800 shadow-sm"
            />
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 absolute left-3 text-gray-400">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </div>

          <button
            onClick={() => setIsSearchOpen(true)}
            className={`hover:text-teal-700 transition-all duration-300 ${isSearchOpen ? "opacity-0 w-0 overflow-hidden" : "opacity-100 w-5"}`}
            aria-label="Search"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </button>
        </div>

        {/* User Icon */}
        <Link
          href={user ? "/account/orders" : "/login"}
          className="hover:text-teal-700 transition-colors flex items-center gap-2"
          aria-label="Account"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
          </svg>
          {/* Optional: Show "Guest" or User's name */}
          {!user && <span className="text-xs hidden lg:block">Guest</span>}
        </Link>

        {/* Cart Icon */}
        <Link href="/cart" className="flex items-center gap-1.5 hover:text-teal-700 transition-colors" aria-label="Cart">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
          </svg>
          <span className="text-xs font-medium">
            {isLoaded ? cartCount : 0} {/* <-- Show 0 until loaded */}
          </span>
        </Link>
      </div>

      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 lg:hidden
          ${isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />


      <div
        className={`fixed top-0 left-0 h-full w-[80%] max-w-sm bg-[#F9F7F2] z-50 shadow-xl transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >

        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <span className="font-serif text-xl text-[#173F40] font-semibold">Menu</span>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-gray-500 hover:text-[#173F40]"
            aria-label="Close menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <nav className="flex flex-col p-6 gap-6">
          <Link href="/shop" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-[#173F40] hover:text-teal-700 transition-colors">
            Shop all
          </Link>
          <Link href="/ornaments" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-[#173F40] hover:text-teal-700 transition-colors">
            Ornaments
          </Link>
          <Link href="/home-decor" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-[#173F40] hover:text-teal-700 transition-colors">
            Home décor
          </Link>
          <Link href="/gifts" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-[#173F40] hover:text-teal-700 transition-colors">
            Gifts
          </Link>
          <Link href="/inspiration" onClick={() => setIsMobileMenuOpen(false)} className="text-lg text-[#173F40] hover:text-teal-700 transition-colors">
            Inspiration
          </Link>
        </nav>
      </div>

    </header>
  );
}