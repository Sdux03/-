import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function CTASection() {
  return (
    <section
      id="cta"
      className="relative py-20 md:py-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #ff6a3d 0%, #ff4757 50%, #e63946 100%)",
      }}
    >
      {/* 装饰光斑 */}
      <div
        className="absolute inset-0 opacity-60 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 70% 30%, rgba(255,255,255,0.2), transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-8 text-center">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6"
          style={{ fontFamily: "var(--font-display)" }}
        >
          立即开启你的经营之旅
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={1}
          className="mx-auto max-w-2xl text-base md:text-lg text-white/85 leading-relaxed mb-10"
        >
          16 年专注，3100 万用户信赖之选。无论你是初创企业还是成熟商家，晨曦都有专属方案助你高效经营。
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={2}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-9 py-4 text-base font-bold text-brand-600 shadow-2xl shadow-black/20 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
          >
            免费开始使用
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href="tel:400-999-6633"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-9 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
          >
            <Phone className="h-5 w-5" />
            400-999-6633
          </a>
        </motion.div>
      </div>
    </section>
  );
}
