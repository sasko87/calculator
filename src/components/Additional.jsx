import React, { useState } from "react";
import { POINT_DIVISOR, POINT_VALUE, POINT_DEDUCTION_PCT } from "../config.js";
import { pointsFromFee, amountFromPoints, fmt } from "../calculations.js";

// Collapsible "Дополнително" block. Never printed.
export default function Additional({ mode, result }) {
  const [open, setOpen] = useState(false);

  const pts = (fee) => pointsFromFee(fee, POINT_DIVISOR);
  const amt = (points) => amountFromPoints(points, POINT_VALUE, POINT_DEDUCTION_PCT);

  let rows = [];
  if (result) {
    if (mode === "lump") {
      const points = pts(result.entryFee);
      rows = [
        { l: "Бодови", v: fmt(points) },
        { l: "Износ", v: `${fmt(amt(points))} €` },
      ];
    } else {
      const initPoints = pts(result.initialFee);
      const monthlyPoints = pts(result.feePerPayment); // per monthly payment
      rows = [
        { l: "Бод за првична уплата", v: fmt(initPoints) },
        { l: "Износ", v: `${fmt(amt(initPoints))} €` },
        { l: "Бод за месечни уплати", v: fmt(monthlyPoints) },
      ];
    }
  }

  return (
    <div className="additional no-print">
      <button
        type="button"
        className="additional-toggle"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span>Дополнително</span>
        <span className="chev">{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className="additional-body">
          {!result ? (
            <p className="muted">Пополнете ги параметрите за да се прикажат податоците.</p>
          ) : (
            <table className="summary">
              <tbody>
                {rows.map((r) => (
                  <tr key={r.l}>
                    <td>{r.l}</td>
                    <td className="r">{r.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
