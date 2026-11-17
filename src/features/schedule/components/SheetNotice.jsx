// Icons
import { RefreshCw } from "lucide-react";

// Data
import {
  SCHEDULE_TEXT,
  SHEET_CHANGE_LABELS,
  SHEET_FIELD_LABELS,
} from "../data/schedule.data";

const timeText = (cell) =>
  [cell?.startTime, cell?.endTime].filter(Boolean).join(" – ");

const cellText = (cell) =>
  cell ? [cell.subject, cell.teacher && `(${cell.teacher})`].filter(Boolean).join(" ") : "—";

/**
 * Bitta o'zgarishning matni. `changed` da faqat o'zgargan qism ko'rsatiladi
 * (`field`), bir nechta narsa o'zgarsa — butun katak "oldin → keyin".
 */
const describeChange = (change) => {
  if (change.type === "added") return `${SHEET_CHANGE_LABELS.added}: ${cellText(change.after)}`;
  if (change.type === "removed") return `${SHEET_CHANGE_LABELS.removed}: ${cellText(change.before)}`;

  const field = SHEET_FIELD_LABELS[change.field];
  if (change.field === "teacher") {
    return `${field}: ${change.before?.teacher || "—"} → ${change.after?.teacher || "—"}`;
  }
  if (change.field === "subject") {
    return `${field}: ${change.before?.subject || "—"} → ${change.after?.subject || "—"}`;
  }
  if (change.field === "time") {
    return `${field}: ${timeText(change.before) || "—"} → ${timeText(change.after) || "—"}`;
  }
  return `${cellText(change.before)} → ${cellText(change.after)}`;
};

/**
 * Sinf darajasidagi ogohlantirish: sheet'dagi jadval amaldagidan farq
 * qiladi (`sheetDiffers`). Ekrandagi jadval — AMALDAGI jadval, o'zgarishlar
 * tasdiqlangach u yangilanadi.
 */
const SheetNotice = ({ sheet }) => (
  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
    <p className="flex items-center gap-2 font-semibold text-amber-800">
      <RefreshCw className="size-4 shrink-0" />
      {SCHEDULE_TEXT.sheetTitle}
    </p>
    <p className="mt-1.5 text-sm text-amber-900">{SCHEDULE_TEXT.sheetBody}</p>
    {!sheet?.diffAvailable && (
      <p className="mt-1 text-sm text-amber-900">{SCHEDULE_TEXT.sheetUnknown}</p>
    )}
    {sheet?.detectedAtLabel && (
      <p className="mt-2 text-xs text-amber-800/80">{sheet.detectedAtLabel}</p>
    )}
  </div>
);

/** Tanlangan kunning kutilayotgan o'zgarishlari (`sheetChanges`). */
export const SheetDayChanges = ({ changes = [] }) => {
  if (!changes.length) return null;

  return (
    <div className="rounded-2xl border border-amber-200 bg-white p-4">
      <p className="text-sm font-semibold text-amber-800">
        {SCHEDULE_TEXT.sheetDayTitle}
      </p>
      <ul className="mt-2 space-y-1.5">
        {changes.map((change) => (
          <li
            key={`${change.order}-${change.type}`}
            className="flex gap-2 text-sm text-gray-700"
          >
            <span className="shrink-0 font-medium text-gray-900">
              {change.order}-dars:
            </span>
            <span>{describeChange(change)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SheetNotice;
