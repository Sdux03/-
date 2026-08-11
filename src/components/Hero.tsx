import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import CountUp from "./CountUp";
import { stats } from "@/data/clients";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32"
      style={{
        background:
          "linear-gradient(135deg, #ff6a3d 0%, #ff4757 45%, #e63946 100%)",
      }}
    >
      {/* 装饰光斑 */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 80% 20%, rgba(255,255,255,0.25), transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 15% 85%, rgba(255,255,255,0.18), transparent 55%)",
        }}
      />
      {/* 网格纹理 */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm text-white/90 backdrop-blur-sm border border-white/20 mb-8"
          >
            <Sparkles className="h-4 w-4" />
            上市企业 · 16年行业沉淀
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight text-white mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            16年专注
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white/95 mb-8"
            style={{ fontFamily: "var(--font-display)" }}
          >
            让经营更简单
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mx-auto max-w-2xl text-lg md:text-xl text-white/85 leading-relaxed mb-10"
          >
            晨曦网为中小企业提供一站式互联网经营服务，涵盖建站、商城、小程序、教育、营销等全场景解决方案。
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Link
              to="/#products"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-brand-600 shadow-xl shadow-black/10 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
            >
              免费体验产品
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
            >
              预约演示
            </Link>
          </motion.div>

          {/* 数据统计 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mx-auto max-w-4xl rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-10"
          >
            <div className="grid grid-cols-3 gap-6 md:gap-10">
              {stats.map((s) => (
                <div key={s.id} className="text-center">
                  <div
                    className="text-4xl md:text-6xl font-black text-white mb-2"
                    style={{ fontFamily: "var(--font-numeric)" }}
                  >
                    <CountUp to={s.value} suffix={s.suffix} duration={s.duration} />
                  </div>
                  <div className="text-sm md:text-base text-white/75">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* 底部波浪过渡 */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full h-12 md:h-20" preserveAspectRatio="none">
          <path
            d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}
