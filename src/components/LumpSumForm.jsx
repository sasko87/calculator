import React from "react";
import FeeSelector from "./FeeSelector.jsx";
import YearsField from "./YearsField.jsx";

const num = (v) => (v === "" ? NaN : Number(v));

// One-off plan: planned amount + mandatory initial deposit
export default function LumpSumForm({ s, set }) {
  return (
    <>
      <label className="field">
        <span>Предвиден износ на инвестицијата (€)</span>
        <input
          type="number"
          min="0"
          step="50"
          value={Number.isNaN(s.amount) ? "" : s.amount}
          onChange={(e) => set({ amount: num(e.target.value) })}
        />
      </label>

      <label className="field">
        <span>Почетен влог (€)</span>
        <input
          type="number"
          min="0"
          step="50"
          value={Number.isNaN(s.initial) ? "" : s.initial}
          onChange={(e) => set({ initial: num(e.target.value) })}
        />
      </label>

      <YearsField years={s.years} onChange={(years) => set({ years })} />
      <FeeSelector fee={s.fee} onChange={(fee) => set({ fee })} />
    </>
  );
}
