"use client";
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Product } from '@/data/products';

interface Props {
    product: Product;
}

const OverlaySection = ({
    children,
    range,
    progress
}: {
    children: React.ReactNode;
    range: [number, number];
    progress: any
}) => {
    const opacity = useTransform(
        progress,
        [range[0] - 0.05, range[0], range[1], range[1] + 0.05],
        [0, 1, 1, 0]
    );
    const y = useTransform(
        progress,
        [range[0] - 0.05, range[0], range[1], range[1] + 0.05],
        [50, 0, 0, -50]
    );

    return (
        <motion.div
            style={{ opacity, y }}
            className="fixed inset-0 flex items-center justify-center pointer-events-none p-6"
        >
            <div className="w-full px-4 md:px-12">
                {children}
            </div>
        </motion.div>
    );
};

export default function ProductTextOverlays({ product }: Props) {
    const { scrollYProgress } = useScroll();

    return (
        <div className="absolute inset-0 z-10">
            {/* Section 1: Intro (Show early) - CENTERED */}
            <OverlaySection progress={scrollYProgress} range={[0, 0.2]}>
                <div className="flex flex-col items-center text-center">
                    <h1 className="text-6xl md:text-9xl font-black uppercase leading-tight tracking-tighter text-gray-900 drop-shadow-2xl">
                        {product.name}
                    </h1>
                    <p className="text-xl md:text-3xl mt-4 font-bold text-accent uppercase tracking-widest drop-shadow-md bg-white/30 backdrop-blur-sm inline-block px-4 py-1 rounded-full border border-white/40">
                        {product.subName}
                    </p>
                </div>
            </OverlaySection>

            {/* Section 2: Features (Midway) - RIGHT ALIGNED */}
            <OverlaySection progress={scrollYProgress} range={[0.3, 0.45]}>
                <div className="flex flex-col items-center md:items-end w-full text-center md:text-right">
                    <h2 className="text-3xl md:text-6xl font-black mb-4 text-white drop-shadow-xl tracking-tighter">
                        {product.section1.title}
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-800 max-w-md font-bold bg-white/40 backdrop-blur-md p-6 rounded-2xl border border-white/50 shadow-sm ml-auto">
                        {product.section1.subtitle}
                    </p>
                </div>
            </OverlaySection>

            {/* Section 3: Ingredients/Stats (Further down) - LEFT ALIGNED */}
            <OverlaySection progress={scrollYProgress} range={[0.55, 0.7]}>
                <div className="flex flex-col items-center md:items-start w-full text-center md:text-left">
                    <h2 className="text-3xl md:text-6xl font-black mb-4 text-white drop-shadow-xl tracking-tighter">
                        {product.section2.title}
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-800 max-w-md font-bold bg-white/40 backdrop-blur-md p-6 rounded-2xl border border-white/50 shadow-sm">
                        {product.section2.subtitle}
                    </p>
                    <div className="flex gap-4 mt-8 justify-center md:justify-start">
                        {product.stats.map(s => (
                            <div key={s.label} className="bg-white/60 backdrop-blur-md border border-white/80 p-4 rounded-xl shadow-lg">
                                <span className="block text-xs uppercase text-gray-600 font-bold tracking-wider">{s.label}</span>
                                <span className="block text-xl font-bold text-gray-900">{s.val}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </OverlaySection>

            {/* Section 4: Outro (Near end) - CENTERED */}
            <OverlaySection progress={scrollYProgress} range={[0.8, 0.9]}>
                <div className="flex flex-col items-center text-center">
                    <h2 className="text-5xl md:text-8xl font-black mb-2 text-gray-900 uppercase drop-shadow-2xl">
                        {product.section3.title}
                    </h2>
                    <p className="text-2xl text-gray-800 font-bold drop-shadow-md">
                        {product.section3.subtitle}
                    </p>
                </div>
            </OverlaySection>
        </div>
    );
}
