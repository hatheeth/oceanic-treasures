// components/forms/SignUpForm.tsx
"use client";

import { useState } from "react";
import Input from "@/app/components/ui/Input";
import Link from "next/link";

export default function SignUpForm() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        newsletter: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // 1. Basic validation
        if (formData.password.length < 8) {
            alert("Password must be at least 8 characters.");
            return;
        }

        // 2. Start loading
        setIsLoading(true);

        try {
            // Simulate an API call (replace this with your actual fetch later)
            console.log("Submitting data:", formData);
            await new Promise((resolve) => setTimeout(resolve, 1500)); // Fake 1.5s delay

            // If successful, you'd usually redirect here:
            // router.push("/dashboard"); 

        } catch (error) {
            console.error("Login failed:", error);
            alert("Something went wrong. Please try again.");
        } finally {
            // 3. Stop loading regardless of success or failure
            setIsLoading(false);
        }
    };




    return (
        <div className="w-full">
            {/* Header */}
            <div className="mb-8">
                <p className="text-xs tracking-widest text-gray-500 uppercase mb-2">
                    Your Oceanic Treasure Account
                </p>
                <h1 className="text-4xl font-serif text-[#173F40] mb-3 ">
                    Join our little coast.
                </h1>
                <p className="text-sm text-gray-600">
                    A home for your favourites, and the treasures to come.
                </p>
            </div>

            {/* Form */}
            <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                {/* Name Row */}
                <div className="grid grid-cols-2 gap-4">
                    <Input
                        type="text"
                        id="firstName"
                        name="firstName"
                        label="First name"
                        placeholder="First name"
                        onChange={handleChange}
                    />
                    <Input type="text" id="lastName" name="lastName" label="Last name" placeholder="Last name" value={formData.lastName}
                        onChange={handleChange} />
                </div>

                <Input
                    id="email"
                    name="email" // Important for the handleChange function
                    label="Email address"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                />

                {/* Password Field (custom because of the "Show" button) */}
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="password" className="text-sm font-medium text-gray-700">
                        Password
                    </label>
                    <div className="relative">
                        <input
                            id="password"
                            name="password"
                            type={showPassword ? "text" : "password"}
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            className="w-full border border-gray-300 rounded-sm px-3 py-2.5 pr-16 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-teal-800 focus:ring-1 focus:ring-teal-800 transition-colors" // Added styles + pr-16 so text doesn't overlap button
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 hover:text-teal-800 font-medium" // Added actual styles
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>
                    </div>
                </div>

                {/* Checkbox */}
                <div className="flex items-start gap-3 mt-2">
                    <input
                        type="checkbox"
                        id="newsletter"
                        name="newsletter"
                        checked={formData.newsletter}
                        onChange={handleChange}

                    />
                    <label htmlFor="newsletter" className="text-sm text-gray-600 leading-tight">
                        Send me new finds, gift ideas, and a little coastal inspiration. (optional)
                    </label>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isLoading} // Disable if loading
                    className={`mt-4 w-full py-3.5 px-4 rounded-sm text-sm font-medium transition-colors flex items-center justify-center gap-2
    ${isLoading
                            ? "bg-teal-900/70 text-white/70 cursor-not-allowed" // Styles when loading
                            : "bg-teal-900 text-white hover:bg-teal-800"        // Styles when normal
                        }`}
                >
                    {isLoading ? (
                        <>
                            {/* Simple CSS Spinner */}
                            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Sigin in...
                        </>
                    ) : (
                        <>
                            Sign in <span aria-hidden="true">&rarr;</span>
                        </>
                    )}
                </button>
            </form>

            {/* Footer Link */}
            <div className="mt-8 text-center text-sm text-gray-600">
                Already have an account?{" "}
                <Link href="/login" className="text-gray-900 underline underline-offset-4 hover:text-teal-800">
                    Log in
                </Link>
            </div>
        </div>
    );
}