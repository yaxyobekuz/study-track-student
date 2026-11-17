// TanStack Query
import { queryOptions } from "@tanstack/react-query";

// Shared
import { createQueryKeys } from "@/shared/lib/query";

// API
import { scheduleAPI } from "../api/schedule.api";

export const scheduleKeys = createQueryKeys("schedule");

export const scheduleQueries = {
  /**
   * O'z sinfi jadvali → `{ today, sheetDiffers, sheet, classes }`.
   * Kalit: ["schedule", "my-class"]
   */
  myClass: () =>
    queryOptions({
      queryKey: [...scheduleKeys.all, "my-class"],
      queryFn: () => scheduleAPI.getMyClass().then((res) => res.data.data),
    }),
};
