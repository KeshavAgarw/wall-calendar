"use client";

import { THEMES, MONTH_SHORT } from "@/data/themes";
import type { DateTuple } from "@/types";

interface NotesPanelProps {
  themeIndex: number;
  rangeStart: DateTuple | null;
  rangeEnd: DateTuple | null;
  rangeDayCount: number | null;
  noteText: string;
  setNoteText: (v: string) => void;
  onSave: () => void;
  onClear: () => void;
  savedMsg: string;
  savedNoteEntries: [string, string][];
  onDeleteNote: (key: string) => void;
  formatDate: (t: DateTuple) => string;
}

function parseLabelFromKey(key: string): string {
  const parts = key.replace("range-", "").split("-");
  if (parts.length >= 3) {
    const m = parseInt(parts[1]);
    const d = parts[2];
    return `${MONTH_SHORT[m]} ${d}`;
  }
  return key;
}

export default function NotesPanel({
  themeIndex,
  rangeStart, rangeEnd, rangeDayCount,
  noteText, setNoteText,
  onSave, onClear, savedMsg,
  savedNoteEntries, onDeleteNote,
  formatDate,
}: NotesPanelProps) {
  const theme = THEMES[themeIndex];

  const panelTitle = rangeEnd
    ? "Date range selected"
    : rangeStart
    ? "Click end date"
    : "Select a date range";

  const notesLabel = rangeStart
    ? `Note for ${formatDate(rangeStart)}${rangeEnd ? " – " + formatDate(rangeEnd) : ""}`
    : "Monthly memo";

  return (
    <div className="flex flex-col gap-4 p-5 border-t sm:border-t-0 sm:border-l border-gray-100">
      {/* Title */}
      <h3 className="font-serif text-[15px] font-semibold" style={{ color: "inherit" }}>
        {panelTitle}
      </h3>

      {/* Range display */}
      <div className="rounded-xl p-3 bg-gray-50 text-sm space-y-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: theme.accent }} />
          <span className="text-gray-400 w-10 text-xs">From</span>
          <span className="font-medium text-gray-700 text-xs">
            {rangeStart ? formatDate(rangeStart) : "—"}
          </span>
        </div>
        <hr className="border-gray-100" />
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: theme.accentEnd }} />
          <span className="text-gray-400 w-10 text-xs">To</span>
          <span className="font-medium text-gray-700 text-xs">
            {rangeEnd ? formatDate(rangeEnd) : "—"}
          </span>
        </div>
        {rangeDayCount && (
          <>
            <hr className="border-gray-100" />
            <p className="text-right text-[11px] text-gray-400">
              {rangeDayCount} day{rangeDayCount !== 1 ? "s" : ""} selected
            </p>
          </>
        )}
      </div>

      {/* Notes area */}
      <div className="flex flex-col gap-2 flex-1">
        <p className="font-serif font-semibold text-[15px]">Notes</p>
        <p className="text-xs text-gray-400">{notesLabel}</p>
        <textarea
          className="flex-1 min-h-[90px] resize-none rounded-xl border border-gray-200 p-3 text-sm leading-relaxed
                     focus:outline-none transition-colors text-gray-700 placeholder-gray-300 bg-white"
          style={{ "--tw-ring-color": theme.accent } as React.CSSProperties}
          onFocus={(e) => (e.target.style.borderColor = theme.accent)}
          onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
          placeholder="Jot something down for this selection..."
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
        />

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={onSave}
            className="px-3 py-1.5 rounded-lg text-xs border transition-colors"
            style={{
              borderColor: theme.accent,
              color: theme.accent,
              background: "transparent",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = theme.accentLight)}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            Save note
          </button>
          <button
            onClick={onClear}
            className="px-3 py-1.5 rounded-lg text-xs border border-gray-200 text-gray-400
                       hover:bg-gray-50 transition-colors"
          >
            Clear range
          </button>
          {savedMsg && (
            <span className="text-xs" style={{ color: theme.accent }}>
              {savedMsg}
            </span>
          )}
        </div>
      </div>

      {/* Saved notes */}
      {savedNoteEntries.length > 0 && (
        <div className="flex flex-col gap-2 max-h-36 overflow-y-auto">
          {savedNoteEntries.map(([key, text]) => (
            <div
              key={key}
              className="flex items-start gap-2 rounded-lg border border-gray-100 bg-gray-50 px-3 py-2 text-xs"
            >
              <span className="font-medium min-w-[42px] text-[11px]" style={{ color: theme.accent }}>
                {parseLabelFromKey(key)}
              </span>
              <span className="flex-1 text-gray-500 truncate">{text}</span>
              <button
                onClick={() => onDeleteNote(key)}
                className="text-gray-300 hover:text-red-400 transition-colors text-sm leading-none flex-shrink-0"
                aria-label="Delete note"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
