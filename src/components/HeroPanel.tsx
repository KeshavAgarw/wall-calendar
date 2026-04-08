"use client";

import Image from "next/image";
import { MONTHS, THEMES } from "@/data/themes";

interface HeroPanelProps {
  month: number;
  year: number;
  themeIndex: number;
  onPrev: () => void;
  onNext: () => void;
  onThemeChange: (i: number) => void;
}

export default function HeroPanel({
  month, year, themeIndex, onPrev, onNext, onThemeChange,
}: HeroPanelProps) {
  const theme = THEMES[themeIndex];
  const imgSrc = theme.images[month] ?? theme.images[0];

  return (
    <div className="relative h-52 sm:h-64 overflow-hidden group cursor-pointer">
      <Image
        key={imgSrc}
        src={imgSrc}
        alt={`${MONTHS[month]} ${year} hero`}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        priority
        sizes="(max-width: 680px) 100vw, 580px"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50" />

      {/* Theme switcher dots */}
      <div className="absolute top-3 right-3 flex gap-1.5 z-10">
        {THEMES.map((t, i) => (
          <button
            key={t.id}
            onClick={() => onThemeChange(i)}
            title={t.label}
            className="w-3.5 h-3.5 rounded-full border-2 transition-transform hover:scale-125 focus:outline-none"
            style={{
              background: t.dotColor,
              borderColor: i === themeIndex ? "#fff" : "rgba(255,255,255,0.45)",
            }}
            aria-label={`Switch to ${t.label} theme`}
          />
        ))}
      </div>

      {/* Month label + nav */}
      <div className="absolute bottom-0 left-0 right-0 px-5 pb-4 flex items-end justify-between">
        <div>
          <p className="text-white/75 text-xs tracking-[0.18em] font-light mb-0.5 font-sans">
            {year}
          </p>
          <h2 className="text-white font-serif text-3xl sm:text-4xl font-semibold leading-none">
            {MONTHS[month].toUpperCase()}
          </h2>
        </div>

        <div className="flex gap-2">
          {[onPrev, onNext].map((fn, idx) => (
            <button
              key={idx}
              onClick={fn}
              className="w-9 h-9 rounded-full flex items-center justify-center text-white text-base
                         border border-white/35 bg-white/20 backdrop-blur-sm
                         hover:bg-white/35 transition-colors focus:outline-none"
              aria-label={idx === 0 ? "Previous month" : "Next month"}
            >
              {idx === 0 ? "←" : "→"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
