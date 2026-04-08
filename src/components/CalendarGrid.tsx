"use client";

import { useMemo } from "react";
import { DAYS_OF_WEEK, HOLIDAYS } from "@/data/themes";
import { THEMES } from "@/data/themes";
import type { DateTuple } from "@/types";

interface CalendarGridProps {
  year: number;
  month: number;
  themeIndex: number;
  getDayState: (y: number, m: number, d: number) => {
    isRangeStart: boolean;
    isRangeEnd: boolean;
    isInRange: boolean;
    hasNote: boolean;
    isToday: boolean;
  };
  onDayClick: (t: DateTuple) => void;
  onDayHover: (t: DateTuple) => void;
  onGridLeave: () => void;
}

export default function CalendarGrid({
  year, month, themeIndex,
  getDayState, onDayClick, onDayHover, onGridLeave,
}: CalendarGridProps) {
  const theme = THEMES[themeIndex];

  const cells = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const offset = firstDay === 0 ? 6 : firstDay - 1;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevDays = new Date(year, month, 0).getDate();
    const result: Array<{ y: number; m: number; d: number; other: boolean }> = [];

    for (let i = 0; i < 42; i++) {
      if (i < offset) {
        const pm = month === 0 ? 11 : month - 1;
        const py = month === 0 ? year - 1 : year;
        result.push({ y: py, m: pm, d: prevDays - offset + i + 1, other: true });
      } else if (i - offset >= daysInMonth) {
        const nm = month === 11 ? 0 : month + 1;
        const ny = month === 11 ? year + 1 : year;
        result.push({ y: ny, m: nm, d: i - offset - daysInMonth + 1, other: true });
      } else {
        result.push({ y: year, m: month, d: i - offset + 1, other: false });
      }
    }
    return result;
  }, [year, month]);

  return (
    <div className="px-4 sm:px-6 pb-5 pt-3 flex-1">
      {/* Day of week header */}
      <div className="grid grid-cols-7 mb-1.5">
        {DAYS_OF_WEEK.map((day, i) => (
          <div
            key={day}
            className="text-center text-[11px] font-medium tracking-wide pb-2"
            style={{ color: i >= 5 ? theme.accent : "var(--muted)" }}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div
        className="grid grid-cols-7 gap-0.5"
        onMouseLeave={onGridLeave}
      >
        {cells.map(({ y, m, d, other }, idx) => {
          const { isRangeStart, isRangeEnd, isInRange, hasNote, isToday } = getDayState(y, m, d);
          const dow = new Date(y, m, d).getDay();
          const isWeekend = dow === 0 || dow === 6;
          const holKey = `${m + 1}-${d}`;
          const holiday = HOLIDAYS[holKey];

          let cellBg = "transparent";
          let cellColor = other ? "#9ca3af" : isWeekend ? theme.accent : "inherit";
          let borderRadius = "8px";
          let textColor = cellColor;

          if (isRangeStart || isRangeEnd) {
            cellBg = theme.accent;
            textColor = "#fff";
            if (isRangeStart && !isRangeEnd) borderRadius = "8px 0 0 8px";
            else if (isRangeEnd && !isRangeStart) borderRadius = "0 8px 8px 0";
            else borderRadius = "8px";
          } else if (isInRange) {
            cellBg = theme.accentLight;
            textColor = theme.accentDark;
            borderRadius = "0";
          }

          return (
            <div
              key={`${y}-${m}-${d}-${idx}`}
              className="relative aspect-square flex items-center justify-center text-[13px] cursor-pointer select-none transition-colors duration-100"
              style={{
                background: cellBg,
                color: textColor,
                borderRadius,
                fontWeight: isToday ? 500 : 400,
                fontStyle: holiday ? "italic" : "normal",
              }}
              onClick={() => onDayClick([y, m, d])}
              onMouseEnter={() => onDayHover([y, m, d])}
              title={holiday}
            >
              {/* Today indicator dot */}
              {isToday && !isRangeStart && !isRangeEnd && (
                <span
                  className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                  style={{ background: theme.accent }}
                />
              )}

              {/* Note indicator */}
              {hasNote && !isRangeStart && !isRangeEnd && (
                <span
                  className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full"
                  style={{ background: theme.noteDot }}
                />
              )}

              <span>{d}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
