import { Product } from "@/app/products/data";

export default function ProductEditorial({ product }: { product: Product }) {
  // We want the first sentence to look like a headline.
  // This splits the description by the first period.
  const sentences = product.description.split(". ");
  const headline = sentences.length > 1 ? sentences[0] + "." : product.description;
  const subtext = sentences.length > 1 ? sentences.slice(1).join(". ") : "";

  return (
    <section className="w-full bg-[#F9F7F2] py-20 px-6 lg:px-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        
        {/* Left Side: Editorial Text */}
        <div className="flex flex-col">
          <h2 className="text-4xl md:text-5xl font-serif text-[#173F40] leading-[1.1] mb-6">
            A little detail.<br />
            A lovely everyday ritual.
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed max-w-md">
            {/* Show the subtext if it exists, otherwise show the full description */}
            {subtext || product.description}
          </p>
        </div>

        {/* Right Side: Specs Table */}
        <div className="flex flex-col pt-2 lg:pt-4">
          
          <h3 className="text-[10px] tracking-widest text-gray-400 uppercase mb-6">
            Details & Dimensions
          </h3>

          <div className="w-full text-sm">
            
            {/* Material */}
            <div className="flex justify-between py-4 border-t border-gray-200">
              <span className="text-gray-500">Material</span>
              <span className="text-[#173F40]">{product.category}</span>
            </div>

            {/* Finish */}
            <div className="flex justify-between py-4 border-t border-gray-200">
              <span className="text-gray-500">Finish</span>
              <span className="text-[#173F40]">{product.finish}</span>
            </div>

            {/* Dimensions */}
            <div className="flex justify-between py-4 border-t border-gray-200">
              <span className="text-gray-500">Dimensions</span>
              <span className="text-[#173F40]">{product.size}</span>
            </div>

            {/* Intended Use (Hardcoded for now, but can be added to DB later) */}
            <div className="flex justify-between py-4 border-t border-gray-200">
              <span className="text-gray-500">Intended use</span>
              <span className="text-[#173F40]">Indoor decorative use</span>
            </div>

          </div>

          {/* Small disclaimer at the bottom */}
          <div className="mt-6 text-xs text-gray-400 leading-relaxed">
            <p>Not intended for food use unless confirmed food-safe.</p>
            <p>Product specifications are illustrative until supplier approval.</p>
          </div>

        </div>
      </div>
    </section>
  );
}