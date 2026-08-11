import { motion } from "motion/react";
import { Target, Eye, Heart, Award, Users, Rocket } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from "@/lib/motion";

const milestones = [
  { year: "2008", event: "晨曦网成立于北京，初心助力中小企业上网" },
  { year: "2012", event: "推出晨曦建站，注册用户突破 100 万" },
  { year: "2016", event: "产品矩阵扩展至商城、小程序、教育等 10 大产品" },
  { year: "2020", event: "注册用户突破 2000 万，服务 100+ 行业" },
  { year: "2024", event: "3100 万注册用户，成为中小企业经营服务标杆" },
];

const values = [
  {
    icon: Target,
    title: "使命",
    desc: "让经营更简单，让每一个中小企业都能享受互联网红利",
  },
  {
    icon: Eye,
    title: "愿景",
    desc: "成为最受信赖的企业互联网经营服务平台",
  },
  {
    icon: Heart,
    title: "价值观",
    desc: "客户第一、拥抱变化、团队合作、诚信担当",
  },
];

const team = [
  { icon: Users, label: "500+", desc: "员工规模" },
  { icon: Award, label: "200+", desc: "技术专利" },
  { icon: Rocket, label: "16", desc: "年深耕" },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        eyebrow="About Us"
        title="关于晨曦"
        subtitle="16 年专注中小企业互联网经营服务，用技术让经营更简单"
      />

      {/* 公司简介 */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-center mb-14"
          >
            <h2
              className="text-3xl md:text-4xl font-black text-gray-900 mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              我们的故事
            </h2>
            <p className="text-base md:text-lg text-gray-500 leading-relaxed">
              晨曦网成立于 2008 年，是一家专注于中小企业互联网经营服务的科技公司。16 年来，我们累计服务超过 3100 万注册用户，覆盖 100+ 行业，提供建站、商城、小程序、教育、营销等一站式解决方案。我们相信，每一个小微个体都值得被数字化赋能，每一次经营都应该更简单。
            </p>
          </motion.div>

          {/* 数据 */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-3 gap-6"
          >
            {team.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  variants={scaleIn}
                  custom={i}
                  className="text-center p-8 rounded-2xl bg-canvas-alt border border-line-soft"
                >
                  <Icon className="h-8 w-8 text-brand-500 mx-auto mb-3" />
                  <div
                    className="text-3xl md:text-4xl font-black text-gray-900 mb-1"
                    style={{ fontFamily: "var(--font-numeric)" }}
                  >
                    {item.label}
                  </div>
                  <div className="text-sm text-gray-500">{item.desc}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 价值观 */}
      <section className="py-20 md:py-24 bg-canvas-alt">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-center mb-14"
          >
            <h2
              className="text-3xl md:text-4xl font-black text-gray-900 mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              我们的信念
            </h2>
            <p className="text-gray-500">使命、愿景与价值观指引我们前行</p>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  variants={scaleIn}
                  custom={i}
                  className="bg-white p-8 rounded-2xl border border-line-soft shadow-sm hover:shadow-lg hover:shadow-brand-500/10 transition-shadow"
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 shadow-lg mb-5">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{v.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 发展历程 */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-center mb-14"
          >
            <h2
              className="text-3xl md:text-4xl font-black text-gray-900 mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              发展历程
            </h2>
            <p className="text-gray-500">16 年沉淀，一步步走来的晨曦</p>
          </motion.div>
          <div className="relative pl-8 md:pl-10">
            {/* 竖线 */}
            <div className="absolute left-2 md:left-3 top-2 bottom-2 w-0.5 bg-gradient-to-b from-brand-500 to-brand-200" />
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                custom={i}
                className="relative mb-10 last:mb-0"
              >
                <div className="absolute -left-8 md:-left-10 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white border-2 border-brand-500">
                  <div className="h-2 w-2 rounded-full bg-brand-500" />
                </div>
                <div className="text-lg font-black text-brand-600 mb-1" style={{ fontFamily: "var(--font-numeric)" }}>
                  {m.year}
                </div>
                <div className="text-base text-gray-700">{m.event}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
