import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";
import { fadeUp, viewportOnce } from "@/lib/motion";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const { name, description, href, icon: Icon, gradient, accent } = product;

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      whileHover={{ y: -6 }}
      className="group relative h-full"
    >
      <Link
        to={href}
        className="flex flex-col h-full rounded-2xl bg-white p-7 border border-line-soft shadow-sm transition-all hover:shadow-2xl hover:shadow-brand-500/10 hover:border-brand-200"
      >
        {/* 图标 */}
        <div
          className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-lg`}
        >
          <Icon className="h-7 w-7 text-white" strokeWidth={2} />
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-2 transition-colors group-hover:text-brand-600">
          {name}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-6 flex-1">{description}</p>

        <span
          className={`inline-flex items-center gap-1 text-sm font-medium ${accent} transition-all`}
        >
          了解详情
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>

        {/* 悬浮装饰角标 */}
        <div className="pointer-events-none absolute right-5 top-5 h-2 w-2 rounded-full bg-brand-300 opacity-0 transition-opacity group-hover:opacity-100" />
      </Link>
    </motion.div>
  );
}
