// components/layout/SignUpHero.tsx
import Image from "next/image";

export default function SignUpHero() {
  return (
    <div className="w-full max-w-md flex flex-col rounded-sm overflow-hidden">
      
      {/* 1. The Image */}
      <div className="relative w-full h-[400px]">
        <Image
          src="/images/H(2).jpg" // Path relative to the public folder
          alt="A coastal bookshelf with a seahorse figurine and a glass vase"
          fill // Makes the image fill the parent container
          className="object-cover" // Ensures the image covers the area without stretching
          priority // Loads the image immediately since it's above the fold
        />
      </div>

      {/* 2. The Quote Box */}
      <div className="bg-[#E6EDEA] p-8 md:p-10">
        <p className="text-xs tracking-widest text-teal-800 mb-3 uppercase font-medium">
          Sea-Inspired, Home-Loved.
        </p>
        <h2 className="text-3xl md:text-4xl font-serif text-teal-950 mb-4 leading-tight">
          Make room for<br />a little coastal calm.
        </h2>
        <p className="text-sm text-teal-900 leading-relaxed">
          Save your favourite finds, keep track of your orders, 
          and make your next visit feel a little more like home.
        </p>
      </div>

    </div>
  );
}