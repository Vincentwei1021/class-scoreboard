export interface Group {
  id: string;
  name: string;
  color: string;
  score: number;
}

export type GroupColor = {
  name: string;
  bg: string;
  text: string;
  border: string;
  light: string;
  rgb: string;
};

export const GROUP_COLORS: GroupColor[] = [
  { name: "红色", bg: "bg-red-500", text: "text-red-500", border: "border-red-500", light: "bg-red-50", rgb: "239,68,68" },
  { name: "蓝色", bg: "bg-blue-500", text: "text-blue-500", border: "border-blue-500", light: "bg-blue-50", rgb: "59,130,246" },
  { name: "绿色", bg: "bg-green-600", text: "text-green-600", border: "border-green-600", light: "bg-green-50", rgb: "22,163,74" },
  { name: "黄色", bg: "bg-yellow-500", text: "text-yellow-500", border: "border-yellow-500", light: "bg-yellow-50", rgb: "234,179,8" },
  { name: "紫色", bg: "bg-purple-600", text: "text-purple-600", border: "border-purple-600", light: "bg-purple-50", rgb: "147,51,234" },
  { name: "粉色", bg: "bg-pink-500", text: "text-pink-500", border: "border-pink-500", light: "bg-pink-50", rgb: "236,72,153" },
  { name: "青色", bg: "bg-teal-600", text: "text-teal-600", border: "border-teal-600", light: "bg-teal-50", rgb: "13,148,136" },
  { name: "橙色", bg: "bg-orange-500", text: "text-orange-500", border: "border-orange-500", light: "bg-orange-50", rgb: "249,115,22" },
];

export const COLOR_HEX: string[] = [
  "#EF4444", "#3B82F6", "#16A34A", "#EAB308",
  "#9333EA", "#EC4899", "#0D9488", "#F97316",
];

export const DEFAULT_GROUP_NAMES = [
  "第一组", "第二组", "第三组", "第四组",
  "第五组", "第六组", "第七组", "第八组",
];

export function createDefaultGroups(count: number): Group[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `group-${i}`,
    name: DEFAULT_GROUP_NAMES[i],
    color: COLOR_HEX[i],
    score: 0,
  }));
}
