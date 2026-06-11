"use client";

import { useState } from "react";

const LABELS = ["", "Skip it", "Meh", "Solid", "Great", "Unmissable"];

export function StarInput({ name }: { name: string }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const active = hover || rating;

  return (
    <div className="flex items-center gap-3">
      <input type="hidden" name={name} value={rating} />
      <div className="flex" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            aria-label={`${value} star${value === 1 ? "" : "s"}`}
            onClick={() => setRating(value)}
            onMouseEnter={() => setHover(value)}
            className={`px-0.5 text-3xl transition-transform hover:scale-110 ${
              value <= active ? "text-honey-500" : "text-fog"
            }`}
          >
            ★
          </button>
        ))}
      </div>
      <span className="min-w-24 text-sm font-medium text-clay">
        {LABELS[active]}
      </span>
    </div>
  );
}
