import React from "react";
import FeeSelector from "./FeeSelector.jsx";
import YearsField from "./YearsField.jsx";

const num = (v) => (v === "" ? NaN : Number(v));

// Monthly-payments plan: initial deposit + monthly payment.
// The entry fee is deducted from the initial deposit and from every payment.
export default function MonthlyForm({ s, set }) {
  return (
    <>
      <label className="field">
        <span>Месечна уплата (€)</span>
        <input
          type="number"
          min="0"
          step="10"
          value={Number.isNaN(s.monthly) ? "" : s.monthly}
          onChange={(e) => set({ monthly: num(e.target.value) })}
        />
      </label>

      <label className="field">
        <span>Почетен влог (€)</span>
        <input
          type="number"
          min="0"
          step="50"
          value={Number.isNaN(s.initialM) ? "" : s.initialM}
          onChange={(e) => set({ initialM: num(e.target.value) })}
        />
      </label>

      <YearsField years={s.years} onChange={(years) => set({ years })} minYears={1} />
      <FeeSelector
        fee={s.fee}
        onChange={(fee) => set({ fee })}
        label="Влезна провизија на месечните уплати (%)"
      />

      <label className="check">
        <input
          type="checkbox"
          checked={s.initialFeeDiff}
          onChange={(e) =>
            set({ initialFeeDiff: e.target.checked, initialFee: s.fee })
          }
        />
        Различна провизија за почетниот влог
      </label>

      {s.initialFeeDiff && (
        <FeeSelector
          fee={s.initialFee}
          onChange={(initialFee) => set({ initialFee })}
          label="Влезна провизија на почетниот влог (%)"
        />
      )}
    </>
  );
}
