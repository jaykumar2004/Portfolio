import React, { useState } from "react";

const TIP_OPTIONS = [10, 15, 18, 20];

const inputClass = "rounded border border-j-line bg-j-bg px-3 py-3 text-xs font-normal outline-none focus:border-[#c6ad4e]";

// A small working React component: a bill splitter that updates as you type.
export default function TipCalculator() {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState(15);
  const [people, setPeople] = useState("2");

  const amount = Number(bill) || 0;
  const count = Math.max(1, Math.floor(Number(people)) || 1);
  const tipAmount = amount * (tip / 100);
  const total = amount + tipAmount;
  const perPerson = total / count;

  return (
    <section aria-labelledby="tip-heading" className="rounded-lg border border-j-line bg-j-surface p-5 sm:p-6">
      <h3 id="tip-heading" className="font-display text-xl font-bold">
        Try it: tip splitter
      </h3>
      <p className="mt-2 text-xs leading-6 text-j-muted">
        A small React component running live in your browser. Enter a bill and the split updates as you type.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <label className="flex flex-col gap-2 text-[11px] font-bold">
          Bill amount
          <input
            type="number"
            min="0"
            step="0.01"
            value={bill}
            onChange={(e) => setBill(e.target.value)}
            placeholder="0.00"
            className={inputClass}
          />
        </label>

        <div className="flex flex-col gap-2 text-[11px] font-bold">
          <span id="tip-label">Tip</span>
          <div role="group" aria-labelledby="tip-label" className="flex flex-wrap gap-2">
            {TIP_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={tip === option}
                onClick={() => setTip(option)}
                className={`rounded border px-3 py-3 text-xs font-bold transition ${
                  tip === option ? "border-j-text bg-j-active text-j-activeText" : "border-j-line bg-j-bg hover:bg-j-hover"
                }`}
              >
                {option}%
              </button>
            ))}
          </div>
        </div>

        <label className="flex flex-col gap-2 text-[11px] font-bold">
          People
          <input
            type="number"
            min="1"
            step="1"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            className={inputClass}
          />
        </label>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 text-center sm:grid-cols-3" aria-live="polite">
        <div className="rounded border border-j-line bg-j-bg p-3">
          <p className="text-[10px] font-bold text-j-muted">TIP</p>
          <p className="mt-1 font-display text-lg font-bold">{tipAmount.toFixed(2)}</p>
        </div>
        <div className="rounded border border-j-line bg-j-bg p-3">
          <p className="text-[10px] font-bold text-j-muted">TOTAL</p>
          <p className="mt-1 font-display text-lg font-bold">{total.toFixed(2)}</p>
        </div>
        <div className="rounded border border-j-line bg-j-bg p-3">
          <p className="text-[10px] font-bold text-j-muted">PER PERSON</p>
          <p className="mt-1 font-display text-lg font-bold">{perPerson.toFixed(2)}</p>
        </div>
      </div>
    </section>
  );
}
