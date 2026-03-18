"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ctx = gsap.context(() => {
      const title = titleRef.current;
      if (title) {
        const lines = title.querySelectorAll(".line");
        
        gsap.from(lines, {
          y: 100,
          opacity: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: "power4.out",
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section 
        ref={ref}
        className="min-h-screen flex items-center px-8 md:px-16 lg:px-24 max-w-7xl mx-auto relative overflow-hidden bg-black"
      >
        {/* Dark gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black" />

        <div className="relative z-10 w-full flex flex-col md:flex-row items-center gap-12">

          {/* Content */}
          <motion.div 
            className="flex-1 min-w-0"
            style={{ opacity }}
          >
            <h1 
              ref={titleRef}
              className="text-3xl md:text-4xl lg:text-5xl font-light leading-snug text-white mb-8"
            >
              <span className="line block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  Strategy, Web, Mobile, AI,
                </motion.span>
              </span>
              <span className="line block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  Solutions built
                </motion.span>
              </span>
              <span className="line block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  with clarity.
                </motion.span>
              </span>
              <span className="line block overflow-hidden">
                <motion.span
                  className="inline-block"
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                >
                  I am Andrew.
                </motion.span>
              </span>
            </h1>
          </motion.div>

          {/* Image */}
          <motion.div
            className="flex-[2] min-w-0 relative h-[500px] md:h-[650px]"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
            style={{ y }}
          >
            <Image
              src="/image.png"
              alt="Profile"
              fill
              className="object-contain"
              priority
            />
            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-orange-500/20 via-transparent to-transparent blur-3xl"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

        </div>

        {/* Ambient light particles */}
        {mounted && [...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-orange-400/50 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center">
            <motion.div 
              className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </section>
    </>
  );
}
