// Shared
import http from "@/shared/api/http";

export const scheduleAPI = {
  /**
   * O'quvchining O'Z sinfi haftalik jadvali + sheet belgisi (`sheetDiffers`).
   *
   * ⚠️ Kalitsiz yo'l: sinf TOKENDAN (o'quvchining a'zoligidan) aniqlanadi,
   * `classId` yuborilmaydi — boshqa sinfning jadvalini so'rab bo'lmaydi.
   */
  getMyClass: () => http.get("/api/schedules/my-class"),
};
