import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronRight } from "lucide-react";

const navItems = [
  { label: "首页", to: "/" },
  { label: "产品中心", to: "/products" },
  { label: "服务保障", to: "/#guarantee" },
  { label: "客户案例", to: "/#clients" },
  { label: "关于我们", to: "/about" },
  { label: "联系我们", to: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // 非首页时强制白色背景；首页未滚动时透明
  const solid = !isHome || scrolled;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-white/90 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.06)] border-b border-line-soft"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <nav className="flex h-16 items-center justify-between">
          {/* 品牌 */}
          <Link to="/" className="flex items-center gap-2">
            <span
              className={`text-2xl font-black tracking-tight ${
                solid ? "text-brand-600" : "text-white"
              }`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              晨曦网
            </span>
          </Link>

          {/* 桌面导航 */}
          <ul className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`text-sm font-medium transition-colors ${
                    solid
                      ? "text-gray-700 hover:text-brand-600"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors ${
                solid ? "text-gray-600 hover:text-brand-600" : "text-white/80 hover:text-white"
              }`}
            >
              登录
            </Link>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:shadow-xl hover:shadow-brand-500/40 hover:-translate-y-0.5"
            >
              立即咨询
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* 移动端菜单按钮 */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="切换菜单"
          >
            {menuOpen ? (
              <X className={solid ? "h-6 w-6 text-gray-900" : "h-6 w-6 text-white"} />
            ) : (
              <Menu className={solid ? "h-6 w-6 text-gray-900" : "h-6 w-6 text-white"} />
            )}
          </button>
        </nav>

        {/* 移动端展开菜单 */}
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="md:hidden pb-4"
          >
            <ul className="flex flex-col gap-1 bg-white rounded-2xl p-3 shadow-xl border border-line-soft">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-600"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
