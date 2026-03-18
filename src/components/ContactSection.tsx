"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const testimonials = [
  {
    text: "Since working together, Andrew has been responsible for the development of our platform which has been instrumental to the growth of our company. He's been highly responsive, organised and strategic in his thinking — an incredibly valued member of our team.",
    name: "Mark Greenspan",
    role: "Founder at InfluenceTHIS Canada",
    avatar: "/wp-content/uploads/2021/07/mark_portrait_circle.png",
  },
  {
    text: "Andrew is AMAZING! If you have any doubt about hiring him, ask me — I am really impressed by this guy!",
    name: "Wilfried Hajek",
    role: "Agile Coach | Speaker | Trainer",
    avatar: "/wp-content/uploads/2021/07/wilfried_hajek_portrait_circle.png",
  },
  {
    text: "Andrew is one of the best professionals we have known. Between his skills you can find good communication and accuracy with the planning in complex projects.",
    name: "Jonathan Castro",
    role: "CEO & Founder at The Cliff",
    avatar: "/wp-content/uploads/2021/07/jonathan_castro_gleam.png",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 px-8 md:px-16 lg:px-24 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">

        {/* Left — availability + contact */}
        <motion.div
          className="bg-gray-50 border border-gray-100 rounded-2xl p-10 flex flex-col justify-between min-h-[420px]"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-light text-gray-900 leading-snug mb-6">
              Available for select<br />freelance opportunities
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Have an exciting project you need help with?
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {[
              { text: "I started with Flutter before most teams knew it existed.", highlight: "Flutter" },
              { text: "That pushed me into SaaS — where strategy matters more than syntax.", highlight: "strategy" },
              { text: "Now I help founders turn complex problems into clean, scalable products.", highlight: "founders" },
            ].map((item, i) => (
              <motion.p
                key={i}
                className="text-gray-500 text-sm leading-relaxed font-light"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.12 * i }}
                dangerouslySetInnerHTML={{
                  __html: item.text.replace(
                    item.highlight,
                    `<span class="text-gray-900 font-semibold">${item.highlight}</span>`
                  ),
                }}
              />
            ))}
          </div>

          <div className="mt-10">
            <a
              href="mailto:hello@andrew.dev"
              className="block text-gray-900 underline underline-offset-4 hover:text-blue-600 transition-colors text-sm"
            >
            </a>
          </div>
        </motion.div>

        {/* Right — testimonials */}
        <div className="grid grid-rows-2 gap-6">
          {/* Large testimonial */}
          <motion.div
            className="bg-violet-500 rounded-2xl p-8 flex gap-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex-1">
              <span className="text-white/40 text-4xl font-serif leading-none">"</span>
              <p className="text-white text-sm leading-relaxed mt-1">{testimonials[0].text}</p>
              <p className="text-white/80 text-xs mt-4 font-medium">— {testimonials[0].name}</p>
              <p className="text-white/50 text-xs">{testimonials[0].role}</p>
            </div>
            <div className="shrink-0">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/20">
                <Image src={testimonials[0].avatar} alt={testimonials[0].name} width={56} height={56} className="object-cover" />
              </div>
            </div>
          </motion.div>

          {/* Two small testimonials */}
          <div className="grid grid-cols-2 gap-6">
            {testimonials.slice(1).map((t, i) => (
              <motion.div
                key={t.name}
                className="bg-violet-400 rounded-2xl p-6 flex flex-col justify-between"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              >
                <div>
                  <span className="text-white/40 text-3xl font-serif leading-none">"</span>
                  <p className="text-white text-xs leading-relaxed mt-1">{t.text}</p>
                </div>
                <div className="flex items-center gap-3 mt-4">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/20 shrink-0">
                    <Image src={t.avatar} alt={t.name} width={40} height={40} className="object-cover" />
                  </div>
                  <div>
                    <p className="text-white/90 text-xs font-medium">— {t.name}</p>
                    <p className="text-white/50 text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
