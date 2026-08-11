import { motion } from "motion/react";
import ProductCard from "./ProductCard";
import { products } from "@/data/products";
import { fadeUp, viewportOnce } from "@/lib/motion";

export default function ProductGrid() {
  return (
    <section id="products" className="relative py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* 标题 */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center mb-14 md:mb-16"
        >
          <p className="text-sm font-semibold tracking-[0.3em] text-brand-500 uppercase mb-4">
            Our Products
          </p>
          <h2
            className="text-3xl md:text-5xl font-black tracking-tight text-gray-900 mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            晨曦网，让经营更简单
          </h2>
          <p className="mx-auto max-w-2xl text-base md:text-lg text-gray-500 leading-relaxed">
            10 大产品矩阵覆盖企业经营全场景，从建站到营销，从门店到教育，一站式助力业务增长
          </p>
        </motion.div>

        {/* 产品网格 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
