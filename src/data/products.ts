import type { LucideIcon } from "lucide-react";
import {
  Globe,
  ShoppingCart,
  Smartphone,
  Store,
  GraduationCap,
  Sparkles,
  FileText,
  MessageSquare,
  Users,
  Image,
} from "lucide-react";

export interface Product {
  id: string;
  name: string;
  description: string;
  /** 产品详情页内部锚点 */
  href: string;
  icon: LucideIcon;
  /** 卡片图标渐变 (Tailwind class fragments) */
  gradient: string;
  /** 悬浮时的图标色 */
  accent: string;
  /** 产品核心特点（用于产品中心页展示） */
  features: string[];
  /** 适用场景 */
  scenario: string;
}

export const products: Product[] = [
  {
    id: "site",
    name: "晨曦建站",
    description: "快速建站，效果丰富，海量模板一键套用",
    href: "/products#site",
    icon: Globe,
    gradient: "from-rose-500 to-orange-500",
    accent: "text-orange-600",
    features: ["1000+ 精品模板", "拖拽式可视化编辑", "响应式自适应", "SEO 优化"],
    scenario: "企业官网、品牌展示、营销落地页",
  },
  {
    id: "mall",
    name: "晨曦商城",
    description: "海量模板，轻松搭建线上商城",
    href: "/products#mall",
    icon: ShoppingCart,
    gradient: "from-amber-500 to-red-500",
    accent: "text-amber-600",
    features: ["多支付方式", "订单管理", "会员体系", "营销插件"],
    scenario: "零售电商、批发、跨境贸易",
  },
  {
    id: "wxapp",
    name: "晨曦轻站小程序",
    description: "3分钟制作专属小程序",
    href: "/products#wxapp",
    icon: Smartphone,
    gradient: "from-sky-500 to-indigo-500",
    accent: "text-sky-600",
    features: ["一键生成", "多端同步", "组件丰富", "无需代码"],
    scenario: "微信生态经营、服务预约、内容分发",
  },
  {
    id: "yueke",
    name: "晨曦门店通",
    description: "线下门店数字化运营系统",
    href: "/products#yueke",
    icon: Store,
    gradient: "from-emerald-500 to-teal-500",
    accent: "text-emerald-600",
    features: ["预约管理", "会员储值", "收银对接", "数据看板"],
    scenario: "美容美发、健身、教培、餐饮门店",
  },
  {
    id: "edu",
    name: "晨曦教育",
    description: "一站式招生、运营、管理系统",
    href: "/products#edu",
    icon: GraduationCap,
    gradient: "from-violet-500 to-purple-500",
    accent: "text-violet-600",
    features: ["在线排课", "学员档案", "家校沟通", "营销招生"],
    scenario: "培训机构、K12、艺术类、职业教培",
  },
  {
    id: "hd",
    name: "晨曦互动",
    description: "玩转主流营销活动",
    href: "/products#hd",
    icon: Sparkles,
    gradient: "from-pink-500 to-rose-500",
    accent: "text-pink-600",
    features: ["抽奖玩法", "裂变引流", "数据统计", "节日模板"],
    scenario: "品牌营销、活动拉新、用户促活",
  },
  {
    id: "flyer",
    name: "晨曦微传单",
    description: "趣味H5，热门微场景营销",
    href: "/products#flyer",
    icon: FileText,
    gradient: "from-cyan-500 to-blue-500",
    accent: "text-cyan-600",
    features: ["H5 模板", "动画特效", "表单收集", "一键分享"],
    scenario: "活动邀请、产品宣传、节日贺卡",
  },
  {
    id: "wxast",
    name: "晨曦公众号助手",
    description: "微信公众号营销好帮手",
    href: "/products#wxast",
    icon: MessageSquare,
    gradient: "from-green-500 to-emerald-500",
    accent: "text-green-600",
    features: ["粉丝管理", "素材编辑", "自动回复", "数据分析"],
    scenario: "公众号运营、内容营销、粉丝变现",
  },
  {
    id: "kht",
    name: "晨曦客户通",
    description: "客户运营专家",
    href: "/products#kht",
    icon: Users,
    gradient: "from-fuchsia-500 to-pink-500",
    accent: "text-fuchsia-600",
    features: ["客户画像", "跟进记录", "销售漏斗", "私域运营"],
    scenario: "销售团队、客服中心、私域流量",
  },
  {
    id: "ktu",
    name: "晨曦快图",
    description: "简单好用在线制图工具",
    href: "/products#ktu",
    icon: Image,
    gradient: "from-orange-500 to-amber-500",
    accent: "text-orange-600",
    features: ["海报模板", "智能抠图", "批量设计", "素材库"],
    scenario: "电商主图、社媒海报、活动宣传",
  },
];
