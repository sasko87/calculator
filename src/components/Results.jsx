import React from "react";
import { SCENARIO_LABELS } from "../config.js";
import { fmt } from "../calculations.js";

function Row({ l, v, strong }) {
  return (
    <tr className={strong ? "strong" : ""}>
      <td>{l}</td>
      <td className="r">{v}</td>
    </tr>
  );
}

/**
 * Shared result view.
 *  rows:   [{ l: label, v: value, strong?: bool }]
 *  result: { scenarios: [{rate, endValue, profit}] } | null
 */
export default function Results({ fundName, rows, result }) {
  return (
    <section className="card result">
      <div className="result-head">
        <div>
          <div className="muted">Инвестициски фонд</div>
          <strong>{fundName}</strong>
        </div>
      </div>

      {!result ? (
        <p className="placeholder">
          Пополнете ги параметрите за да се прикаже пресметката.
        </p>
      ) : (
        <>
          <table className="summary">
            <tbody>
              {rows.map((r) => (
                <Row key={r.l} {...r} />
              ))}
            </tbody>
          </table>

          <div className="scenarios">
            {result.scenarios.map((sc, i) => (
              <div className={`scenario s${i}`} key={i}>
                <div className="sc-title">{SCENARIO_LABELS[i]}</div>
                <div className="muted">Очекуван просечен годишен принос</div>
                <div className="big">{fmt(sc.rate)} %</div>
                <div className="muted">Вредност на инвестицијата на крајот</div>
                <div className="big">{fmt(sc.endValue)} €</div>
                <div className="muted">Вкупна заработка</div>
                <div className={sc.profit >= 0 ? "big pos" : "big neg"}>
                  {fmt(sc.profit)} €
                </div>
              </div>
            ))}
          </div>

          <p className="disclaimer">
            Оваа пресметка е од информативен карактер и може да се разликува од
            реално остварениот резултат. При пресметката е користено сложено
            вкаматување.
          </p>

          <div className="actions no-print">
            <button className="btn" onClick={() => window.print()}>
              Печати / PDF
            </button>
          </div>
        </>
      )}
    </section>
  );
}
