"use client";

import { products } from "@/data/products";
import ProductVisualScroll from "@/components/ProductVisualScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect } from "react";
import { ArrowRight, Truck, ShieldCheck, Leaf } from "lucide-react";

export default function Home() {
  // Currently supporting single product, but designed for array index 
  const currentIndex = 0;
  const product = products[currentIndex];

  useEffect(() => {
    // Reset scroll on product change which is standard for scrollytelling
    window.scrollTo(0, 0);
  }, [currentIndex]);

  return (
    <main
      className="min-h-screen transition-colors duration-700 ease-in-out"
      style={{ background: product.gradient }}
    >
      <Navbar />

      {/* --- SCROLLYTELLING HERO --- */}
      <section className="relative">
        {/* The sticky sticky magic happens inside VisualScroll */}
        <ProductVisualScroll product={product} />

        {/* Logic layer for text that fades in/out over the canvas */}
        <ProductTextOverlays product={product} />
      </section>

      {/* --- DETAILS SECTION (After scroll) --- */}
      <section className="relative z-10 bg-white min-h-screen flex flex-col">
        <div className="max-w-7xl mx-auto px-6 py-24 w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-accent font-bold uppercase tracking-widest text-sm mb-2 block">The Experience</span>
            <h2 className="text-5xl font-black mb-6 text-gray-900 leading-tight">{product.detailsSection.title}</h2>
            <p className="text-xl text-gray-600 leading-relaxed font-medium">
              {product.detailsSection.description}
            </p>
          </div>
          <div className="relative aspect-square bg-gray-100 rounded-3xl overflow-hidden flex items-center justify-center">
            {/* In a real scenario, a static packshot would go here */}
            <span className="text-gray-400 font-bold text-2xl">Packshot / Detail View</span>
          </div>
        </div>

        {/* Freshness Grid */}
        <div className="bg-gray-50 py-24 w-full">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <Leaf className="w-10 h-10 text-green-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">Farm Fresh</h3>
              <p className="text-gray-500">Sourced directly from verified farmers.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <ShieldCheck className="w-10 h-10 text-blue-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">Quality Sealed</h3>
              <p className="text-gray-500">Triple-layer protective packaging.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <Truck className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">Rapid Delivery</h3>
              <p className="text-gray-500">From our factory to your doorstep.</p>
            </div>
          </div>
        </div>

        {/* Buy Now Section */}
        <div className="bg-black text-white py-32 text-center">
          <h2 className="text-5xl md:text-7xl font-black mb-8">Ready to Crunch?</h2>
          <p className="text-2xl text-gray-400 mb-12">Grab your {product.name} pack today.</p>
          <div className="flex justify-center gap-4">
            <button className="bg-accent hover:bg-orange-600 text-white px-10 py-4 rounded-full text-xl font-bold transition-all transform hover:scale-105">
              Buy Now - {product.price}
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
