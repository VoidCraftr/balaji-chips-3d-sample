"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    // Transform background opacity based on scroll
    const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.8]);
    const blur = useTransform(scrollY, [0, 100], [0, 12]);

    useEffect(() => {
        const unsubscribe = scrollY.on("change", (latest) => {
            setIsScrolled(latest > 50);
        });
        return () => unsubscribe();
    }, [scrollY]);

    return (
        <motion.nav
            style={{
                backgroundColor: useTransform(
                    bgOpacity,
                    (o) => `rgba(255, 255, 255, ${o})`
                ),
                backdropFilter: useTransform(blur, (b) => `blur(${b}px)`),
            }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled ? "border-gray-200/50" : "border-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    {/* Abstract 'Crunch' Icon */}
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-accent group-hover:rotate-12 transition-transform duration-300">
                        <path d="M16 2L19.5 12.5L30 16L19.5 19.5L16 30L12.5 19.5L2 16L12.5 12.5L16 2Z" fill="currentColor" />
                    </svg>
                    <span className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-amber-600">
                        BALAJI
                    </span>
                </Link>

                {/* CTA */}
                <button className="relative overflow-hidden group bg-black text-white px-6 py-2.5 rounded-full font-medium text-sm hover:bg-gray-900 transition-colors">
                    <span className="flex items-center gap-2 relative z-10">
                        Buy Now
                        <ShoppingBag size={16} />
                    </span>
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                </button>
            </div>
        </motion.nav>
    );
}
