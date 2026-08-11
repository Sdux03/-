import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { clients } from "@/data/clients";
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from "@/lib/motion";

export default function ClientLogos() {
  return (
    <section id="clients" className="relative py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center mb-14 md:mb-16"
        >
          <p className="text-sm font-semibold tracking-[0.3em] text-brand-500 uppercase mb-4">
            Trusted Clients
          </p>
          <h2
            className="text-3xl md:text-5xl font-black tracking-tight text-gray-900 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            他们都在用晨曦
          </h2>
          <p className="mx-auto max-w-2xl text-base md:text-lg text-gray-500">
            超 3100 万注册用户的共同选择，覆盖 100+ 行业
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 md:gap-5"
        >
          {clients.map((c, i) => (
            <motion.div
              key={c.id}
              variants={scaleIn}
              custom={i}
              className="group relative flex h-24 flex-col items-center justify-center gap-2 rounded-2xl bg-canvas-alt border border-line-soft transition-all hover:bg-white hover:shadow-lg hover:shadow-brand-500/10 hover:border-brand-200 cursor-pointer"
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${c.color} text-lg font-bold transition-transform group-hover:scale-110`}
              >
                {c.initial}
              </div>
              <span className="text-xs text-gray-500 font-medium">{c.name}</span>
              <ArrowUpRight className="absolute right-2 top-2 h-3.5 w-3.5 text-gray-300 opacity-0 transition-all group-hover:opacity-100 group-hover:text-brand-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
