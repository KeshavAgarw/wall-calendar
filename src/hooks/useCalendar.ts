"use client";

import { useState, useCallback, useEffect } from "react";
import type { DateTuple, NotesStore } from "@/types";
import { MONTH_SHORT } from "@/data/themes";

const STORAGE_KEY = "wall-calendar-notes";
const THEME_KEY = "wall-calendar-theme";

function toDate([y, m, d]: DateTuple): Date {
  return new Date(y, m, d);
}

function dateTupleKey([y, m, d]: DateTuple): string {
  return `${y}-${m}-${d}`;
}

function noteRangeKey(start: DateTuple | null, end: DateTuple | null, year: number, month: number): string {
  if (!start) return `month-${year}-${month}`;
  const endStr = end ? `${end[0]}-${end[1]}-${end[2]}` : "";
  return `range-${start[0]}-${start[1]}-${start[2]}-${endStr}`;
}

export function formatDate([y, m, d]: DateTuple): string {
  return `${MONTH_SHORT[m]} ${d}, ${y}`;
}

export function useCalendar() {
  const today = new Date();
  const [curYear, setCurYear] = useState(today.getFullYear());
  const [curMonth, setCurMonth] = useState(today.getMonth());
  const [rangeStart, setRangeStart] = useState<DateTuple | null>(null);
  const [rangeEnd, setRangeEnd] = useState<DateTuple | null>(null);
  const [hovered, setHovered] = useState<DateTuple | null>(null);
  const [isSelecting, setIsSelecting] = useState(false);
  const [notes, setNotes] = useState<NotesStore>({});
  const [noteText, setNoteText] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [themeIndex, setThemeIndex] = useState(0);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setNotes(JSON.parse(stored));
      const ti = localStorage.getItem(THEME_KEY);
      if (ti !== null) setThemeIndex(Number(ti));
    } catch {}
  }, []);

  const persistNotes = useCallback((n: NotesStore) => {
    setNotes(n);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(n)); } catch {}
  }, []);

  const goToPrev = useCallback(() => {
    setCurMonth((m) => {
      if (m === 0) { setCurYear((y) => y - 1); return 11; }
      return m - 1;
    });
    setRangeStart(null); setRangeEnd(null); setHovered(null); setIsSelecting(false);
  }, []);

  const goToNext = useCallback(() => {
    setCurMonth((m) => {
      if (m === 11) { setCurYear((y) => y + 1); return 0; }
      return m + 1;
    });
    setRangeStart(null); setRangeEnd(null); setHovered(null); setIsSelecting(false);
  }, []);

  const handleDayClick = useCallback((tuple: DateTuple) => {
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(tuple);
      setRangeEnd(null);
      setIsSelecting(true);
    } else {
      const s = toDate(rangeStart);
      const c = toDate(tuple);
      if (c < s) { setRangeEnd(rangeStart); setRangeStart(tuple); }
      else { setRangeEnd(tuple); }
      setIsSelecting(false);
    }
    setHovered(null);
  }, [rangeStart, rangeEnd]);

  const handleDayHover = useCallback((tuple: DateTuple) => {
    if (isSelecting && rangeStart && !rangeEnd) setHovered(tuple);
  }, [isSelecting, rangeStart, rangeEnd]);

  const clearRange = useCallback(() => {
    setRangeStart(null); setRangeEnd(null); setHovered(null); setIsSelecting(false);
    setNoteText("");
  }, []);

  const saveNote = useCallback(() => {
    if (!noteText.trim()) return;
    const key = noteRangeKey(rangeStart, rangeEnd, curYear, curMonth);
    const updated = { ...notes, [key]: noteText.trim() };
    if (rangeStart) updated[dateTupleKey(rangeStart)] = noteText.trim();
    persistNotes(updated);
    setSavedMsg("Saved!");
    setTimeout(() => setSavedMsg(""), 2000);
  }, [noteText, rangeStart, rangeEnd, curYear, curMonth, notes, persistNotes]);

  const deleteNote = useCallback((key: string) => {
    const updated = { ...notes };
    delete updated[key];
    persistNotes(updated);
  }, [notes, persistNotes]);

  const loadNoteForRange = useCallback(() => {
    const key = noteRangeKey(rangeStart, rangeEnd, curYear, curMonth);
    setNoteText(notes[key] || "");
  }, [rangeStart, rangeEnd, curYear, curMonth, notes]);

  // Auto-load note when range changes
  useEffect(() => { loadNoteForRange(); }, [loadNoteForRange]);

  const changeTheme = useCallback((idx: number) => {
    setThemeIndex(idx);
    try { localStorage.setItem(THEME_KEY, String(idx)); } catch {}
  }, []);

  // Compute effective range for rendering
  const effectiveEnd = rangeEnd ?? hovered;

  function getDayState(year: number, month: number, day: number): {
    isRangeStart: boolean;
    isRangeEnd: boolean;
    isInRange: boolean;
    hasNote: boolean;
    isToday: boolean;
  } {
    const cellDate = new Date(year, month, day);
    const rS = rangeStart ? toDate(rangeStart) : null;
    const rE = effectiveEnd ? toDate(effectiveEnd) : null;

    let lo = rS, hi = rE;
    if (rS && rE && rS > rE) { lo = rE; hi = rS; }

    const isRangeStart = !!lo && cellDate.getTime() === lo.getTime();
    const isRangeEnd = !!hi && cellDate.getTime() === hi.getTime();
    const isInRange = !!(lo && hi && cellDate > lo && cellDate < hi);
    const hasNote = !!notes[dateTupleKey([year, month, day])];
    const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;

    return { isRangeStart, isRangeEnd, isInRange, hasNote, isToday };
  }

  const rangeDayCount = rangeStart && rangeEnd
    ? Math.round(Math.abs(toDate(rangeEnd).getTime() - toDate(rangeStart).getTime()) / 86400000) + 1
    : null;

  const savedNoteEntries = Object.entries(notes)
    .filter(([k]) => !k.startsWith("month-") && !k.match(/^\d{4}-\d+-\d+$/))
    .slice(-8)
    .reverse();

  return {
    curYear, curMonth,
    rangeStart, rangeEnd,
    isSelecting,
    notes, noteText, setNoteText,
    savedMsg,
    themeIndex, changeTheme,
    goToPrev, goToNext,
    handleDayClick, handleDayHover,
    clearRange, saveNote, deleteNote,
    getDayState,
    rangeDayCount,
    savedNoteEntries,
    formatDate,
    noteRangeKey: () => noteRangeKey(rangeStart, rangeEnd, curYear, curMonth),
  };
}
