"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const expertise = [
  {
    number: "01",
    title: "Software Development",
    subtitle: "SaaS",
    description: "Cloud-native SaaS products with clean architecture and long-term maintainability.",
    skills: ["Dart", "Python", "Java", "JavaScript", "TypeScript", "OOP", "Functional", "Cloud-based solutions", "Multi-tenant architecture", "Scalability"],
  },
  {
    number: "02",
    title: "Mobile Development",
    subtitle: "Flutter",
    description: "Cross-platform mobile apps for Android and iOS — performant, beautiful, and built to scale.",
    skills: ["Android", "iOS", "Flutter", "Cross-Platform", "Performance optimization"],
  },
  {
    number: "03",
    title: "AI & Machine Learning",
    subtitle: "Intelligence",
    description: "Turning data into decisions with modern ML frameworks, NLP, and computer vision.",
    skills: ["Python", "TensorFlow", "PyTorch", "NLP", "Computer Vision", "Predictive analytics"],
  },
  {
    number: "04",
    title: "Strategy",
    subtitle: "Product & Architecture",
    description: "Aligning technical decisions with business goals through agile thinking and solution architecture.",
    skills: ["Product development", "Technical strategy", "Agile methodologies", "Solution architecture"],
  },
];

export default function ExpertiseModal({ isOpen, onClose }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    const handleKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const preventPageScroll = (e: WheelEvent) => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const atTop = scrollTop === 0 && e.deltaY < 0;
      const atBottom = scrollTop + clientHeight >= scrollHeight && e.deltaY > 0;
      if (!atTop && !atBottom) {
        e.stopPropagation();
      } else {
        e.preventDefault();
      }
    };
    el.addEventListener("wheel", preventPageScroll, { passive: false });
    return () => el.removeEventListener("wheel", preventPageScroll);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9998] flex flex-col"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {/* Background image with overlay */}
          <div className="fixed inset-0 -z-10">
            <img src="/image.png" alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]" />
          </div>
          {/* Header */}
          <div className="shrink-0 bg-white/30 backdrop-blur-md border-b border-white/40 px-8 md:px-16 py-5 flex justify-between items-center">
            <span className="text-xs text-blue-600 tracking-[0.2em] uppercase font-medium">My Expertise</span>
            <button
              onClick={onClose}
              className="flex items-center gap-2 text-sm text-sky-400 hover:text-sky-700 transition-colors"
            >
              Close
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Scrollable content */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-none">
            <div className="max-w-6xl mx-auto px-8 md:px-16 pt-8 pb-16">
            {/* Title */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h2 className="text-4xl font-light text-blue-900 leading-tight">
                My Expertise
              </h2>
              <div className="w-16 h-0.5 bg-sky-300 mt-3" />
            </motion.div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {expertise.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border-0 shadow-xl shadow-black/10 hover:shadow-2xl hover:shadow-black/20 hover:-translate-y-1 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                >
                  {/* Number + subtitle */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest">
                      {item.subtitle}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-semibold text-blue-900 mb-3">{item.title}</h3>

                  {/* Description */}
                  <p className="text-blue-800/70 text-sm leading-relaxed mb-4">{item.description}</p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full hover:bg-blue-100 hover:text-blue-900 transition-colors font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
