import { motion } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, viewportOnce } from "@/lib/motion";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

/**
 * 子页面通用顶部头部（带橙红渐变背景与标题）
 */
export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  children,
}: PageHeaderProps) {
  return (
    <section
      className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-24"
      style={{
        background: "linear-gradient(135deg, #ff6a3d 0%, #ff4757 50%, #e63946 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-60 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 80% 20%, rgba(255,255,255,0.25), transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-8 text-center">
        {eyebrow && (
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-sm font-semibold tracking-[0.3em] text-white/80 uppercase mb-4"
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="text-4xl md:text-6xl font-black tracking-tight text-white mb-5"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mx-auto max-w-2xl text-base md:text-lg text-white/85 leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
        {children && (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            viewport={viewportOnce}
            custom={3}
            className="mt-8"
          >
            {children}
          </motion.div>
        )}
      </div>
      {/* 底部波浪过渡 */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full h-10 md:h-16" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
