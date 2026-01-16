"use client";
import React, { useRef, useEffect, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { Product } from "@/data/products";

interface Props {
    product: Product;
}

export default function ProductVisualScroll({ product }: Props) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Use a ref for images to avoid 190 re-renders
    const imagesRef = useRef<HTMLImageElement[]>([]);
    // We still need a state to trigger the "Loading" UI removal
    const [firstFrameLoaded, setFirstFrameLoaded] = useState(false);

    // Scroll 500vh for long scrub
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Render function defined outside to be accessible
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // High DPI / Retina
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.scale(dpr, dpr);

        const img = imagesRef.current[index];

        if (img) {
            const canvasAspect = window.innerWidth / window.innerHeight;
            const imgAspect = img.width / img.height;

            let drawWidth, drawHeight, offsetX, offsetY;

            if (canvasAspect > imgAspect) {
                drawHeight = window.innerHeight;
                drawWidth = drawHeight * imgAspect;
                offsetX = (window.innerWidth - drawWidth) / 2;
                offsetY = 0;
            } else {
                drawWidth = window.innerWidth;
                drawHeight = drawWidth / imgAspect;
                offsetX = 0;
                offsetY = (window.innerHeight - drawHeight) / 2;
            }

            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        }
    };

    // Initial Load & Progressive Loading
    useEffect(() => {
        let active = true;

        const loadFrame = (index: number) => {
            const img = new Image();
            // New HD format: ezgif-frame-001.jpg
            const frameNum = (index + 1).toString().padStart(3, "0");
            img.src = `${product.folderPath}/ezgif-frame-${frameNum}.jpg`;

            img.onload = () => {
                if (!active) return;
                imagesRef.current[index] = img;

                // If it's the first frame, trigger UI update and initial render
                if (index === 0) {
                    setFirstFrameLoaded(true);
                    renderFrame(0);
                }
            };
        };

        // 1. Load first frame ASAP
        loadFrame(0);

        // 2. Load the rest in background
        for (let i = 1; i < product.totalFrames; i++) {
            loadFrame(i);
        }

        return () => { active = false; };
    }, [product.folderPath, product.totalFrames]);

    // Scroll Listener
    useEffect(() => {
        const update = () => {
            const progress = scrollYProgress.get();
            const index = Math.min(
                product.totalFrames - 1,
                Math.floor(progress * (product.totalFrames - 1))
            );
            renderFrame(index);
        };

        const unsubscribe = scrollYProgress.on("change", update);
        window.addEventListener("resize", update); // Handle resize re-draws

        return () => {
            unsubscribe();
            window.removeEventListener("resize", update);
        };
    }, [scrollYProgress, product.totalFrames]); // No dependency on imagesRef needed since it's mutable

    return (
        <div ref={containerRef} className="h-[500vh] relative">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {!firstFrameLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center text-accent font-bold animate-pulse">
                        INITIALIZING CRUNCH...
                    </div>
                )}
                {/* Canvas is always present but we draw when ready */}
                <canvas className="w-full h-full" ref={canvasRef} />
            </div>
        </div>
    );
}
