"use client";

import { useCalendar } from "@/hooks/useCalendar";
import HeroPanel from "./HeroPanel";
import CalendarGrid from "./CalendarGrid";
import NotesPanel from "./NotesPanel";

export default function CalendarWidget() {
  const cal = useCalendar();

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center p-4 sm:p-8">
      <div
        className="bg-white rounded-2xl overflow-hidden w-full max-w-[900px] border border-gray-100 shadow-sm
                   grid grid-cols-1 sm:grid-cols-[1fr_300px]"
      >
        {/* Left: hero + grid */}
        <div className="flex flex-col">
          <HeroPanel
            month={cal.curMonth}
            year={cal.curYear}
            themeIndex={cal.themeIndex}
            onPrev={cal.goToPrev}
            onNext={cal.goToNext}
            onThemeChange={cal.changeTheme}
          />
          <CalendarGrid
            year={cal.curYear}
            month={cal.curMonth}
            themeIndex={cal.themeIndex}
            getDayState={cal.getDayState}
            onDayClick={cal.handleDayClick}
            onDayHover={cal.handleDayHover}
            onGridLeave={() => {}}
          />
        </div>

        {/* Right: notes panel */}
        <NotesPanel
          themeIndex={cal.themeIndex}
          rangeStart={cal.rangeStart}
          rangeEnd={cal.rangeEnd}
          rangeDayCount={cal.rangeDayCount}
          noteText={cal.noteText}
          setNoteText={cal.setNoteText}
          onSave={cal.saveNote}
          onClear={cal.clearRange}
          savedMsg={cal.savedMsg}
          savedNoteEntries={cal.savedNoteEntries}
          onDeleteNote={cal.deleteNote}
          formatDate={cal.formatDate}
        />
      </div>
    </div>
  );
}
