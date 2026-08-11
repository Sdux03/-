export interface Client {
  id: string;
  name: string;
  /** 简化 logo: 用品牌首字 + 色块 */
  initial: string;
  color: string;
}

export const clients: Client[] = [
  { id: "c1", name: "明轩设计", initial: "明", color: "bg-rose-100 text-rose-600" },
  { id: "c2", name: "海蓝餐饮", initial: "海", color: "bg-sky-100 text-sky-600" },
  { id: "c3", name: "瑞丰商贸", initial: "瑞", color: "bg-emerald-100 text-emerald-600" },
  { id: "c4", name: "星辰教育", initial: "星", color: "bg-violet-100 text-violet-600" },
  { id: "c5", name: "悦动健身", initial: "悦", color: "bg-amber-100 text-amber-600" },
  { id: "c6", name: "青木家居", initial: "青", color: "bg-green-100 text-green-600" },
  { id: "c7", name: "鲲鹏物流", initial: "鲲", color: "bg-blue-100 text-blue-600" },
  { id: "c8", name: "云图科技", initial: "云", color: "bg-fuchsia-100 text-fuchsia-600" },
];

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  /** 数字滚动到该值需要的时间(ms) */
  duration: number;
}

export const stats: StatItem[] = [
  { id: "users", value: 3100, suffix: "万", label: "注册用户", duration: 1600 },
  { id: "years", value: 16, suffix: "年", label: "行业经验", duration: 1200 },
  { id: "industries", value: 100, suffix: "+", label: "行业覆盖", duration: 1400 },
];
