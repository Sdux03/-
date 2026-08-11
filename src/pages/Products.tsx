import { motion } from "motion/react";
import { Check, ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { products } from "@/data/products";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function Products() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        eyebrow="Our Products"
        title="产品中心"
        subtitle="10 大产品矩阵覆盖企业经营全场景，从建站到营销，一站式助力业务增长"
      />

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="space-y-8 md:space-y-10">
            {products.map((p, i) => {
              const Icon = p.icon;
              const isEven = i % 2 === 1;
              return (
                <motion.article
                  key={p.id}
                  id={p.id}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  custom={i}
                  className="scroll-mt-24 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center p-7 md:p-10 rounded-3xl bg-canvas-alt border border-line-soft hover:shadow-xl hover:shadow-brand-500/5 transition-shadow"
                >
                  {/* 图标区 */}
                  <div className={`md:col-span-3 ${isEven ? "md:order-2" : ""}`}>
                    <div
                      className={`inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${p.gradient} shadow-xl`}
                    >
                      <Icon className="h-10 w-10 text-white" strokeWidth={2} />
                    </div>
                  </div>

                  {/* 内容区 */}
                  <div className={`md:col-span-9 ${isEven ? "md:order-1" : ""}`}>
                    <h3
                      className="text-2xl md:text-3xl font-black text-gray-900 mb-3"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {p.name}
                    </h3>
                    <p className="text-base text-gray-500 leading-relaxed mb-4">{p.description}</p>

                    {/* 特点 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5">
                      {p.features.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-sm text-gray-700">
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-brand-100">
                            <Check className="h-3 w-3 text-brand-600" strokeWidth={3} />
                          </span>
                          {f}
                        </div>
                      ))}
                    </div>

                    {/* 场景 + CTA */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-line-soft">
                      <div className="text-sm text-gray-500">
                        <span className="text-gray-400">适用场景：</span>
                        {p.scenario}
                      </div>
                      <a
                        href="/contact"
                        className={`inline-flex items-center gap-1 text-sm font-semibold ${p.accent} hover:gap-2 transition-all`}
                      >
                        立即咨询
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
