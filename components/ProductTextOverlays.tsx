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
            className="fixed inset-0 flex items-center justify-center pointer-events-none p-4 md:p-6"
        >
            <div className="w-full px-2 md:px-12">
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
                <div className="flex flex-col items-center text-center mt-10 md:mt-0">
                    <h1 className="text-4xl sm:text-6xl md:text-9xl font-black uppercase leading-none tracking-tighter text-gray-900 drop-shadow-2xl">
                        {product.name}
                    </h1>
                    <p className="text-sm sm:text-xl md:text-3xl mt-2 md:mt-4 font-bold text-accent uppercase tracking-widest drop-shadow-md bg-white/30 backdrop-blur-sm inline-block px-3 py-1 rounded-full border border-white/40">
                        {product.subName}
                    </p>
                </div>
            </OverlaySection>

            {/* Section 2: Features (Midway) - RIGHT ALIGNED */}
            <OverlaySection progress={scrollYProgress} range={[0.3, 0.40]}>
                <div className="flex flex-col items-center md:items-end w-full text-center md:text-right pt-20 md:pt-0">
                    <h2 className="text-3xl md:text-6xl font-black mb-2 md:mb-4 text-gray-900 md:text-white drop-shadow-xl md:drop-shadow-2xl tracking-tighter leading-none">
                        {product.section1.title}
                    </h2>
                    <p className="text-base sm:text-xl md:text-2xl text-gray-800 max-w-xs md:max-w-md font-bold bg-white/40 backdrop-blur-md p-4 md:p-6 rounded-2xl border border-white/50 shadow-sm ml-auto mr-auto md:mr-0">
                        {product.section1.subtitle}
                    </p>
                </div>
            </OverlaySection>

            {/* Section 3: Ingredients/Stats (Further down) - LEFT ALIGNED */}
            <OverlaySection progress={scrollYProgress} range={[0.50, 0.65]}>
                <div className="flex flex-col items-center md:items-start w-full text-center md:text-left pt-20 md:pt-0">
                    <h2 className="text-3xl md:text-6xl font-black mb-2 md:mb-4 text-gray-900 md:text-white drop-shadow-xl md:drop-shadow-2xl tracking-tighter leading-none">
                        {product.section2.title}
                    </h2>
                    <p className="text-base sm:text-xl md:text-2xl text-gray-800 max-w-xs md:max-w-md font-bold bg-white/40 backdrop-blur-md p-4 md:p-6 rounded-2xl border border-white/50 shadow-sm">
                        {product.section2.subtitle}
                    </p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-4 mt-4 md:mt-8">
                        {product.stats.map(s => (
                            <div key={s.label} className="bg-white/60 backdrop-blur-md border border-white/80 p-2 md:p-4 rounded-xl shadow-lg min-w-[30%] md:min-w-0">
                                <span className="block text-[10px] md:text-xs uppercase text-gray-600 font-bold tracking-wider">{s.label}</span>
                                <span className="block text-lg md:text-xl font-bold text-gray-900">{s.val}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </OverlaySection>

            {/* Section 4: Outro (Near end) - CENTERED */}
            <OverlaySection progress={scrollYProgress} range={[0.8, 0.9]}>
                <div className="flex flex-col items-center text-center">
                    <h2 className="text-4xl sm:text-5xl md:text-8xl font-black mb-2 text-gray-900 uppercase drop-shadow-2xl leading-none">
                        {product.section3.title}
                    </h2>
                    <p className="text-lg sm:text-2xl text-gray-800 font-bold drop-shadow-md">
                        {product.section3.subtitle}
                    </p>
                </div>
            </OverlaySection>
        </div>
    );
}
