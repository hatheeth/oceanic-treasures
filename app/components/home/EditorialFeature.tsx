// components/home/EditorialFeature.tsx
import Image from "next/image";
import Link from "next/link";

export default function EditorialFeature() {
  return (
    // Background color is slightly darker/warmer than the main #F9F7F2 to make it pop
    <section className="w-full bg-[#F4EFE6] py-16 lg:py-24 px-6 lg:px-12">
      
      {/* Centered container to stop it from stretching too wide on huge screens */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left Side: Image */}
        <div className="w-full lg:w-1/2 relative aspect-[4/3] lg:aspect-square shadow-md">
          <Image
            src="/images/H(2).jpg" 
            alt="A coastal bookshelf styled with a seahorse and sea glass"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        {/* Right Side: Text Content */}
        <div className="w-full lg:w-1/2 flex flex-col items-start">
          
          {/* Eyebrow */}
          <p className="text-xs tracking-widest text-[#173F40] font-semibold uppercase mb-4">
            The Coastal Edit
          </p>

          {/* Headline */}
          <h2 className="text-4xl md:text-5xl font-serif text-[#173F40] leading-[1.15] mb-6">
            Make room<br />
            for a slower tide.
          </h2>

          {/* Body Text */}
          <p className="text-base text-gray-600 max-w-md mb-8 leading-relaxed">
            A shell on the bedside. Sea glass on the shelf. 
            Small details that bring a little ocean calm 
            to everyday living.
          </p>

          {/* Link with underline */}
          <Link 
            href="/home-accent" 
            className="group flex items-center gap-2 text-sm font-medium text-[#173F40] pb-1 border-b border-[#173F40] hover:text-teal-700 hover:border-teal-700 transition-colors"
          >
            Explore home accents
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={1.5} 
              stroke="currentColor" 
              className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </Link>

        </div>
      </div>
    </section>
  );
}