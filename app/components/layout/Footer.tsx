// components/layout/Footer.tsx
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
    return (
        <footer className="w-full bg-[#1F3F3D] text-white pt-16 pb-8 px-6 lg:px-12">
            <div className="max-w-7xl mx-auto">

                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="text-3xl font-serif font-semibold tracking-tight mb-3 block">
                            Oceanic Treasures
                        </Link>
                        <p className="text-sm text-gray-300">
                            Sea-inspired objects. Everyday joy.
                        </p>
                    </div>

                    {/* Explore Links */}
                    <div>
                        <h4 className="text-sm font-medium mb-4">Explore</h4>
                        <ul className="flex flex-col gap-3 text-sm text-gray-300">
                            <li><Link href="/shop" className="hover:text-white transition-colors">Shop all</Link></li>
                            <li><Link href="/ornaments" className="hover:text-white transition-colors">Ornaments</Link></li>
                            <li><Link href="/home-decor" className="hover:text-white transition-colors">Home décor</Link></li>
                            <li><Link href="/gifts" className="hover:text-white transition-colors">Gifts</Link></li>
                        </ul>
                    </div>

                    {/* Help Links */}
                    <div>
                        <h4 className="text-sm font-medium mb-4">Need a hand?</h4>
                        <ul className="flex flex-col gap-3 text-sm text-gray-300">
                            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                            <li><Link href="/shipping" className="hover:text-white transition-colors">Shipping & returns</Link></li>
                            <li><Link href="/care" className="hover:text-white transition-colors">Product care</Link></li>
                            <li><Link href="/faqs" className="hover:text-white transition-colors">FAQs</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">

                    {/* Copyright & Socials */}
                    <div className="flex items-center gap-4">
                        <span>&copy; Oceanic Treasures</span>
                        <div className="flex items-center gap-3">
                            {/* Instagram Icon */}
                            <a href="#" aria-label="Instagram" className="hover:text-white transition-colors">
                                <Image
                                    src="/icons/insta.png"
                                    alt="Instagram"
                                    width={16}
                                    height={16}
                                    className="w-6 h-6" 
                                />
                            </a>
                            {/* Facebook Icon */}
                            <a href="#" aria-label="Facebook" className="hover:text-white transition-colors">
                                <Image
                                    src="/icons/face.png"
                                    alt="Instagram"
                                    width={16}
                                    height={16}
                                    className="w-6 h-6" 
                                />
                            </a>

                            <a href="#" aria-label="Pinterest" className="hover:text-white transition-colors">
                                <Image
                                    src="/icons/whats.png"
                                    alt="Instagram"
                                    width={16}
                                    height={16}
                                    className="w-6 h-6" 
                                />
                            </a>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of service</Link>
                    </div>
                </div>

            </div>
        </footer>
    );
}