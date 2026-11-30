// app/products/[...slug]/page.tsx
import { products } from "@/app/products/data";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import Newsletter from "@/app/components/home/Newsletter";
import ProductGallery from "@/app/components/products/ProductGallery";
import ProductDetails from "@/app/components/products/ProductDetails";
import Footer from "@/app/components/layout/Footer";
import Header from "@/app/components/layout/Header";
import ProductEditorial from "@/app/components/products/ProductEditorial";
import ProductCare from "@/app/components/products/ProductCare";
import RelatedProducts from "@/app/components/products/RelatedProducts";

interface ProductPageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: [product.slug, product.id],
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const urlSlug = slug[0];
  const urlId = slug[1];

  const product = urlId
    ? products.find((p) => p.id === urlId)
    : products.find((p) => p.slug === urlSlug);

  if (!product) notFound();

  const isCanonical = urlSlug === product.slug && urlId === product.id;
  if (!isCanonical) redirect(`/products/${product.slug}/${product.id}`);

  return (
    <div className="w-full bg-[#F9F7F2] flex flex-col min-h-screen">
      <Header/>
      <main className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-12 flex-grow">
        
        {/* Breadcrumbs */}
        <div className="text-xs text-gray-500 mb-8 flex gap-2">
          <Link href="/homepage" className="hover:text-[#173F40]">Home</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category.toLowerCase()}`} className="hover:text-[#173F40]">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#173F40]">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 pb-10">
          
          {/* Left Side: Gallery Component */}
          <ProductGallery images={product.images} productName={product.name} />

          {/* Right Side: Details Component */}
          <ProductDetails product={product} />
          
        </div>
        <ProductEditorial product={product} />
      </main>

      <ProductCare product={product} />  
      <RelatedProducts currentProduct={product} allProducts={products} />
      <Newsletter />
      <Footer/>
    </div>
  );
}