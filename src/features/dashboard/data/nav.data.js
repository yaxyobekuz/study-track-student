// Icons
import {
  CalendarCheck,
  CalendarDays,
  Coins,
  Gamepad2,
  GraduationCap,
  TriangleAlert,
} from "lucide-react";

// Bosh sahifadagi asosiy kartalar.
// ⚠️ "Mening moliyam" ATAYLAB YO'Q (biznes qarori, 2026-11-17): moliya bo'limi
// o'quvchi va ota-onaga umuman ko'rsatilmaydi, server ham `/api/invoices/my`
// ni yopgan. Kartani qaytarmang.
const topNavItems = [
  {
    to: "/schedule",
    label: "Dars jadvali",
    description: "Sinfingizning haftalik darslari",
    icon: CalendarDays,
    gradientFrom: "from-sky-400",
    gradientTo: "to-sky-700",
  },
  {
    to: "/attendance",
    label: "Davomatim",
    description: "Kelgan va kelmagan kunlaringiz",
    icon: CalendarCheck,
    gradientFrom: "from-emerald-400",
    gradientTo: "to-emerald-700",
  },
  {
    to: "/penalties",
    label: "Jarimalar",
    description: "Jarimalaringizni ko'rish uchun",
    icon: TriangleAlert,
    gradientFrom: "from-orange-400",
    gradientTo: "to-orange-700",
  },
  {
    to: "/certificates",
    label: "Sertifikatlarim",
    description: "Topshirish muddati va mavzu progressi",
    icon: GraduationCap,
    gradientFrom: "from-violet-400",
    gradientTo: "to-violet-700",
  },
  {
    to: "/transactions",
    label: "Tangalar",
    description: "Tanga tranzaksiyalari tarixi",
    icon: Coins,
    gradientFrom: "from-amber-400",
    gradientTo: "to-amber-700",
  },
  {
    to: "/games",
    label: "O'yinlar",
    description: "Aqlingizni chiniqtirish uchun",
    icon: Gamepad2,
    gradientFrom: "from-yellow-400",
    gradientTo: "to-yellow-700",
  },
];

export { topNavItems };
