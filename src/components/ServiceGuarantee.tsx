import { motion } from "motion/react";
import { guarantees } from "@/data/guarantees";
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from "@/lib/motion";

export default function ServiceGuarantee() {
  return (
    <section
      id="guarantee"
      className="relative py-20 md:py-28 bg-canvas-alt overflow-hidden"
    >
      {/* 背景装饰 */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 20% 50%, rgba(255,106,61,0.06), transparent 40%), radial-gradient(circle at 80% 50%, rgba(255,71,87,0.06), transparent 40%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center mb-14 md:mb-16"
        >
          <p className="text-sm font-semibold tracking-[0.3em] text-brand-500 uppercase mb-4">
            Service Guarantee
          </p>
          <h2
            className="text-3xl md:text-5xl font-black tracking-tight text-gray-900 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            服务保障
          </h2>
          <p className="mx-auto max-w-2xl text-base md:text-lg text-gray-500">
            16 年行业沉淀，5 重保障让每一次合作都安心无忧
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8"
        >
          {guarantees.map((g, i) => {
            const Icon = g.icon;
            return (
              <motion.div
                key={g.id}
                variants={scaleIn}
                custom={i}
                className="group flex flex-col items-center text-center"
              >
                <div className="relative mb-5">
                  <div className="absolute inset-0 rounded-full bg-brand-500/10 blur-xl group-hover:bg-brand-500/20 transition-colors" />
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white border border-line-soft shadow-sm transition-all group-hover:shadow-lg group-hover:shadow-brand-500/10 group-hover:-translate-y-1">
                    <Icon className="h-8 w-8 text-brand-500" strokeWidth={2} />
                  </div>
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{g.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{g.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
