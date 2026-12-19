import React from "react";
import { MIN_YEARS, MAX_YEARS } from "../config.js";

export default function YearsField({ years, onChange, minYears = MIN_YEARS }) {
  return (
    <label className="field">
      <span>Години на инвестицијата</span>
      <input
        type="number"
        min={minYears}
        max={MAX_YEARS}
        step="1"
        value={Number.isNaN(years) ? "" : years}
        onChange={(e) => onChange(e.target.value === "" ? NaN : Number(e.target.value))}
      />
      <input
        type="range"
        min={minYears}
        max={MAX_YEARS}
        value={Number.isNaN(years) ? minYears : years}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}
