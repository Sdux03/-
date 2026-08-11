import type { LucideIcon } from "lucide-react";
import { Star, Clock, Award, ShieldCheck, Lightbulb } from "lucide-react";

export interface Guarantee {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const guarantees: Guarantee[] = [
  {
    id: "after-sales",
    title: "五星售后服务保障",
    description: "全程跟踪，及时响应",
    icon: Star,
  },
  {
    id: "stable",
    title: "16年沉淀系统稳定",
    description: "成熟架构，稳定可靠",
    icon: Clock,
  },
  {
    id: "listed",
    title: "上市企业质量保证",
    description: "上市企业，质量背书",
    icon: Award,
  },
  {
    id: "secure",
    title: "多重认证安全可靠",
    description: "数据加密，多重认证",
    icon: ShieldCheck,
  },
  {
    id: "patent",
    title: "专利技术品效更佳",
    description: "专利技术，品效合一",
    icon: Lightbulb,
  },
];
