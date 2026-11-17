/**
 * Hafta kunlari tugmalaridagi qisqa yorliq. Tartib va kalitlar serverdagi
 * `ScheduleDay` enumi bilan AYNI — to'liq nomni (`dayLabel`) server beradi.
 */
export const SCHEDULE_DAY_SHORT = {
  dushanba: "Du",
  seshanba: "Se",
  chorshanba: "Ch",
  payshanba: "Pa",
  juma: "Ju",
  shanba: "Sh",
};

// Jadvalda yakshanba yo'q: bugun yakshanba bo'lsa birinchi kun ochiladi.
export const FALLBACK_DAY = "dushanba";

/**
 * Sheet'dagi o'zgarish turi (`sheetChanges[].type`).
 * `changed` da nima o'zgargani `field` bilan aniqlanadi.
 */
export const SHEET_CHANGE_LABELS = {
  added: "Qo'shiladi",
  removed: "Olib tashlanadi",
  changed: "O'zgaradi",
};

export const SHEET_FIELD_LABELS = {
  teacher: "O'qituvchi",
  subject: "Fan",
  time: "Vaqt",
};

export const SCHEDULE_TEXT = {
  title: "Dars jadvali",
  noClass: "Siz hali sinfga biriktirilmagansiz",
  noClassHint:
    "Sinfingiz belgilangach, dars jadvali shu yerda ko'rinadi.",
  emptyDay: "Bu kunda dars yo'q",
  sheetTitle: "Dars jadvali yangilanmoqda",
  sheetBody:
    "Jadvalga o'zgarishlar kiritilgan, lekin ular hali tasdiqlanmagan. Quyida hozir amalda bo'lgan jadval.",
  sheetUnknown: "Qaysi darslar o'zgarishi hali aniq emas.",
  sheetDayTitle: "Bu kun kutilayotgan o'zgarishlar",
  lessonChanged: "O'zgaradi",
};
