// app/account/profile/page.tsx
"use client";

import { useAuth } from "@/app/context/authContext";
import CheckoutInput from "@/app/components/checkout/CheckoutInput";
import Link from "next/link";

export default function ProfilePage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="flex flex-col gap-12">
      
      {/* Personal Details Form */}
      <div>
        <h2 className="text-2xl font-serif text-[#173F40] mb-2">Personal details</h2>
        <p className="text-xs text-gray-500 mb-6">For a more personal hello and a smoother checkout.</p>
        
        <form className="flex flex-col gap-4 max-w-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CheckoutInput id="firstName" label="First name" defaultValue={user.firstName} />
            <CheckoutInput id="lastName" label="Last name" defaultValue={user.lastName} />
          </div>
          <CheckoutInput id="email" label="Email address" type="email" defaultValue={user.email} />
          <CheckoutInput id="phone" label="Phone number (optional)" defaultValue={user.phone} />
          
          <button type="button" className="bg-[#173F40] text-white text-sm font-medium px-6 py-3 w-fit hover:bg-teal-900 transition-colors mt-2">
            Save changes &rarr;
          </button>
        </form>
      </div>

      <hr className="border-gray-200" />

      {/* Saved Address */}
      <div>
        <h2 className="text-2xl font-serif text-[#173F40] mb-2">Your saved address</h2>
        <p className="text-xs text-gray-500 mb-6">Your favourite place to receive a little coast.</p>
        
        <div className="flex flex-col md:flex-row gap-4 items-start">
          <div className="border border-gray-200 bg-white p-6 rounded-sm flex-1 max-w-md">
            <p className="text-sm font-medium text-[#173F40] mb-3">Home · Default</p>
            <p className="text-xs text-gray-600 leading-relaxed mb-4">
              {user.firstName} {user.lastName}<br />
              128 Seabreeze Avenue, Apt 4<br />
              San Francisco, CA 94122<br />
              United States
            </p>
            <button className="text-xs text-[#173F40] underline underline-offset-4 hover:text-teal-700">
              Edit address ↗
            </button>
          </div>
          
          <button className="border border-gray-300 text-[#173F40] text-sm px-6 py-2 hover:border-[#173F40] transition-colors bg-transparent">
            + Add new address
          </button>
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* Account Preferences */}
      <div>
        <h2 className="text-2xl font-serif text-[#173F40] mb-6">Account preferences</h2>
        
        <div className="flex flex-col md:flex-row justify-between gap-8 max-w-2xl">
          <div>
            <p className="text-sm font-medium text-[#173F40] mb-1">Email inspiration</p>
            <p className="text-xs text-gray-500 mb-2">Subscribed</p>
            <button className="text-xs text-[#173F40] underline underline-offset-4 hover:text-teal-700">
              Manage ↗
            </button>
          </div>
          
          <div>
            <p className="text-sm font-medium text-[#173F40] mb-1">Password & security</p>
            <p className="text-xs text-gray-500 mb-2">Last updated 3 months ago</p>
            <button className="text-xs text-[#173F40] underline underline-offset-4 hover:text-teal-700">
              Change password ↗
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}