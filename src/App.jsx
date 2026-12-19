import React, { useMemo, useState } from "react";
import { FUNDS, MODES, MAX_FEE, MIN_YEARS, MAX_YEARS } from "./config.js";
import { calculate, calculateMonthly, fmt } from "./calculations.js";
import LumpSumForm from "./components/LumpSumForm.jsx";
import MonthlyForm from "./components/MonthlyForm.jsx";
import Results from "./components/Results.jsx";
import Additional from "./components/Additional.jsx";

// ---------- URL state (for the "copy link" feature) ----------
function readUrl() {
  const p = new URLSearchParams(window.location.search);
  const fund = FUNDS.find((f) => f.id === p.get("fund")) || FUNDS[0];
  const mode = MODES.some((m) => m.id === p.get("mode")) ? p.get("mode") : "lump";
  const num = (k, d) => {
    const v = parseFloat(p.get(k));
    return Number.isFinite(v) ? v : d;
  };
  return {
    fundId: fund.id,
    mode,
    amount: num("amount", 10000),
    initial: num("initial", 1000),
    monthly: num("monthly", 100),
    initialM: num("initialm", 0),
    initialFeeDiff: p.get("ifd") === "1",
    initialFee: num("ifee", num("fee", fund.defaultFee)),
    years: num("years", 15),
    fee: num("fee", fund.defaultFee),
  };
}

function validate(s, fund) {
  const errors = [];
  const feeOk = Number.isFinite(s.fee) && s.fee >= 0 && s.fee <= MAX_FEE;

  if (s.mode === "lump") {
    if (
      !Number.isFinite(s.amount) ||
      !Number.isFinite(s.initial) ||
      s.amount < 0 ||
      s.initial < 0 ||
      s.initial > s.amount ||
      !feeOk
    )
      errors.push("Внесете валидни вредности.");
    else if (s.initial < fund.minInitial || s.initial <= (s.amount * s.fee) / (100 + s.fee))
      errors.push("Почетниот влог е мал за да се активира инвестицискиот план.");
  } else {
    if (
      !Number.isFinite(s.monthly) ||
      s.monthly <= 0 ||
      !Number.isFinite(s.initialM) ||
      s.initialM < 0 ||
      !feeOk ||
      (s.initialFeeDiff &&
        !(Number.isFinite(s.initialFee) && s.initialFee >= 0 && s.initialFee <= MAX_FEE))
    )
      errors.push("Внесете валидни вредности.");
  }

  // One-off plan: 10-30 years. Monthly mode: no minimum duration (1-30 years).
  const minYears = s.mode === "lump" ? MIN_YEARS : 1;
  if (!Number.isInteger(s.years) || s.years < minYears || s.years > MAX_YEARS)
    errors.push(
      s.mode === "lump"
        ? `Инвестициски план може да биде на период од минимум ${MIN_YEARS} години до максимум ${MAX_YEARS} години.`
        : `Инвестицискиот период може да биде најмногу ${MAX_YEARS} години.`
    );
  return errors;
}

export default function App() {
  const [s, setS] = useState(readUrl);
  const set = (patch) => setS((prev) => ({ ...prev, ...patch }));

  const fund = FUNDS.find((f) => f.id === s.fundId);
  const errors = useMemo(() => validate(s, fund), [s, fund]);

  const result = useMemo(() => {
    if (errors.length) return null;
    return s.mode === "lump"
      ? calculate({
          amount: s.amount,
          initial: s.initial,
          years: s.years,
          feePct: s.fee,
          returns: fund.returns,
        })
      : calculateMonthly({
          monthly: s.monthly,
          initial: s.initialM,
          years: s.years,
          feePct: s.fee,
          initialFeePct: s.initialFeeDiff ? s.initialFee : s.fee,
          returns: fund.returns,
        });
  }, [s, fund, errors]);

  const rows = useMemo(() => {
    if (!result) return [];
    if (s.mode === "lump")
      return [
        { l: "Предвиден износ на инвестицијата", v: `${fmt(s.amount)} €` },
        { l: "Почетен влог", v: `${fmt(s.initial)} €` },
        { l: "Години на инвестицијата", v: s.years },
        { l: "Месечна уплата (автоматски)", v: `${fmt(result.monthly)} €` },
        { l: "Влезна провизија", v: `${fmt(s.fee)} %` },
        { l: "Износ на Влезна Провизија", v: `${fmt(result.entryFee)} €` },
        { l: "Нето почетен влог", v: `${fmt(result.netInitial)} €` },
        { l: "Нето Инвестициски влог", v: `${fmt(result.totalInvested)} €` },
        { l: "Вкупна инвестирана сума", v: `${fmt(result.totalInvested)} €`, strong: true },
      ];
    return [
      { l: "Почетен влог", v: `${fmt(s.initialM)} €` },
      { l: "Месечна уплата", v: `${fmt(s.monthly)} €` },
      { l: "Години на инвестицијата", v: s.years },
      { l: "Вкупно уплатено", v: `${fmt(result.totalPaid)} €` },
      { l: "Влезна провизија на месечни уплати", v: `${fmt(s.fee)} %` },
      { l: "Влезна провизија на почетен влог (%)", v: `${fmt(s.initialFeeDiff ? s.initialFee : s.fee)} %` },
      { l: "Износ на влезна провизија на почетен влог", v: `${fmt(result.initialFee)} €` },
      { l: "Влезна провизија по месечна уплата", v: `${fmt(result.feePerPayment)} €` },
      { l: "Вкупна влезна провизија", v: `${fmt(result.totalFees)} €` },
      { l: "Нето почетен влог", v: `${fmt(result.netInitial)} €` },
      { l: "Нето месечна уплата", v: `${fmt(result.netMonthly)} €` },
      { l: "Вкупна инвестирана сума", v: `${fmt(result.totalInvested)} €`, strong: true },
    ];
  }, [result, s]);

  return (
    <div className="page">
      <header className="top">
        <h1>Калкулатор</h1>
        <p className="sub">Инвестициски калкулатор</p>
      </header>

      <div className="layout">
        <section className="card no-print">
          <h2>Параметри</h2>

          <div className="fund-tabs" role="tablist">
            {FUNDS.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={f.id === s.fundId}
                className={f.id === s.fundId ? "tab active" : "tab"}
                onClick={() => set({ fundId: f.id, fee: f.defaultFee })}
              >
                {f.name}
              </button>
            ))}
          </div>

          <div className="mode-tabs" role="tablist" aria-label="Начин на уплата">
            {MODES.map((m) => (
              <button
                key={m.id}
                role="tab"
                aria-selected={m.id === s.mode}
                className={m.id === s.mode ? "mode active" : "mode"}
                onClick={() => set({ mode: m.id })}
              >
                {m.label}
              </button>
            ))}
          </div>

          {s.mode === "lump" ? (
            <LumpSumForm s={s} set={set} />
          ) : (
            <MonthlyForm s={s} set={set} />
          )}

          {errors.length > 0 && (
            <ul className="errors">
              {errors.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          )}

          <Additional mode={s.mode} result={result} />
        </section>

        <Results fundName={fund.name} rows={rows} result={result} />
      </div>
    </div>
  );
}
