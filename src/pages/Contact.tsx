import { useState } from "react";
import { motion } from "motion/react";
import { Phone, Mail, MapPin, Send, MessageCircle, Clock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from "@/lib/motion";

const contactMethods = [
  {
    icon: Phone,
    label: "客服热线",
    value: "400-999-6633",
    desc: "工作日 9:00-21:00",
    color: "from-rose-500 to-orange-500",
  },
  {
    icon: Mail,
    label: "邮箱",
    value: "service@chenxi.com",
    desc: "7x12 小时回复",
    color: "from-sky-500 to-indigo-500",
  },
  {
    icon: MessageCircle,
    label: "在线咨询",
    value: "点击对话",
    desc: "实时在线解答",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: MapPin,
    label: "地址",
    value: "北京市海淀区中关村软件园",
    desc: "欢迎到访交流",
    color: "from-violet-500 to-purple-500",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", company: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", phone: "", company: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        eyebrow="Contact Us"
        title="联系我们"
        subtitle="有任何需求或疑问，欢迎随时联系晨曦，我们将第一时间为你服务"
      />

      {/* 联系方式 */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            {contactMethods.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={c.label}
                  variants={scaleIn}
                  custom={i}
                  className="text-center p-7 rounded-2xl bg-canvas-alt border border-line-soft hover:shadow-lg hover:shadow-brand-500/10 transition-shadow"
                >
                  <div
                    className={`inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${c.color} shadow-lg mb-4`}
                  >
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <div className="text-sm text-gray-500 mb-1">{c.label}</div>
                  <div className="text-base font-bold text-gray-900 mb-1">{c.value}</div>
                  <div className="text-xs text-gray-400">{c.desc}</div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* 表单 + 信息 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* 表单 */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="bg-white p-8 md:p-10 rounded-3xl border border-line-soft shadow-sm"
            >
              <h2
                className="text-2xl md:text-3xl font-black text-gray-900 mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                留下你的需求
              </h2>
              <p className="text-sm text-gray-500 mb-6">填写表单，顾问将在 1 个工作日内联系你</p>

              {submitted && (
                <div className="mb-5 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700 flex items-center gap-2">
                  <Send className="h-4 w-4" />
                  提交成功，我们会尽快与你联系！
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    姓名 <span className="text-brand-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="请输入你的姓名"
                    className="w-full rounded-xl border border-line-soft px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    手机号 <span className="text-brand-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="请输入手机号"
                    className="w-full rounded-xl border border-line-soft px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">公司名称</label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="选填"
                    className="w-full rounded-xl border border-line-soft px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">需求描述</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="请简要描述你的需求"
                    className="w-full rounded-xl border border-line-soft px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 hover:shadow-xl hover:shadow-brand-500/40 transition-all"
                >
                  <Send className="h-4 w-4" />
                  提交需求
                </button>
              </form>
            </motion.div>

            {/* 右侧信息 */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              custom={1}
              className="space-y-6"
            >
              <div className="bg-ink-900 text-white p-8 md:p-10 rounded-3xl">
                <h3
                  className="text-xl font-bold mb-5"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  服务时间
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-brand-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-sm font-medium">工作日</div>
                      <div className="text-sm text-gray-400">9:00 - 21:00</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-brand-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-sm font-medium">周末</div>
                      <div className="text-sm text-gray-400">10:00 - 18:00</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-brand-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-sm font-medium">紧急热线</div>
                      <div className="text-sm text-gray-400">400-999-6633（7x24）</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 地图占位 */}
              <div className="rounded-3xl overflow-hidden border border-line-soft bg-canvas-alt h-64 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-10 w-10 text-brand-400 mx-auto mb-2" />
                  <div className="text-sm text-gray-500">北京市海淀区中关村软件园</div>
                  <div className="text-xs text-gray-400 mt-1">地图展示区</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
