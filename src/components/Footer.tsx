import { Link } from "react-router-dom";
import { products } from "@/data/products";

const footerLinks = [
  {
    title: "产品服务",
    links: products.slice(0, 6).map((p) => ({ label: p.name, to: p.href })),
  },
  {
    title: "关于晨曦",
    links: [
      { label: "公司介绍", to: "/about" },
      { label: "企业资质", to: "/about" },
      { label: "新闻动态", to: "/about" },
      { label: "加入我们", to: "/contact" },
      { label: "联系我们", to: "/contact" },
    ],
  },
  {
    title: "帮助支持",
    links: [
      { label: "帮助中心", to: "/contact" },
      { label: "使用教程", to: "/products" },
      { label: "售后服务", to: "/contact" },
      { label: "意见反馈", to: "/contact" },
      { label: "投诉建议", to: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-12">
          {/* 品牌区 */}
          <div className="col-span-2 md:col-span-2">
            <h3
              className="text-2xl font-black text-white mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              晨曦网
            </h3>
            <p className="text-sm leading-relaxed text-gray-400 mb-6 max-w-sm">
              16 年专注中小企业互联网经营服务，品质保障。提供建站、商城、小程序、教育、营销等一站式解决方案，让经营更简单。
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <span className="text-brand-400">客服热线：</span>
                <span>400-999-6633</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <span className="text-brand-400">邮箱：</span>
                <span>service@chenxi.com</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <span className="text-brand-400">地址：</span>
                <span>北京市海淀区中关村软件园</span>
              </div>
            </div>
          </div>

          {/* 链接区 */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-gray-400 transition-colors hover:text-brand-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 版权 */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © 2024 晨曦网 北京晨曦网络科技有限公司 版权所有 京ICP备12066591号
          </p>
          <div className="flex items-center gap-6">
            <Link to="/contact" className="text-xs text-gray-500 hover:text-brand-400 transition-colors">
              隐私政策
            </Link>
            <Link to="/contact" className="text-xs text-gray-500 hover:text-brand-400 transition-colors">
              服务条款
            </Link>
            <Link to="/contact" className="text-xs text-gray-500 hover:text-brand-400 transition-colors">
              网站地图
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
