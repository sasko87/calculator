import React from "react";
import { FEE_PRESETS, MAX_FEE } from "../config.js";

export default function FeeSelector({ fee, onChange, label = "Влезна провизија (%)" }) {
  const isPreset = FEE_PRESETS.includes(Number(fee));
  return (
    <div className="field">
      <span>{label}</span>
      <div className="chips">
        {FEE_PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            className={Number(fee) === p ? "chip active" : "chip"}
            onClick={() => onChange(p)}
          >
            {p}%
          </button>
        ))}
        <button
          type="button"
          className={!isPreset ? "chip active" : "chip"}
          onClick={() => !isPreset || onChange(2.5)}
        >
          Друго
        </button>
      </div>
      <input
        type="number"
        min="0"
        max={MAX_FEE}
        step="0.1"
        value={Number.isNaN(fee) ? "" : fee}
        onChange={(e) => onChange(e.target.value === "" ? NaN : Number(e.target.value))}
      />
    </div>
  );
}
