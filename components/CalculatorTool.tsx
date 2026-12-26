"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { tools } from "@/lib/calculator-tools";

/** One page layout for every calculator tool; the maths is in lib/. */
export function CalculatorTool({
  slug,
  title,
  details,
}: {
  slug: string;
  title: string;
  details: string;
}) {
  const tool = tools[slug];
  const [raw, setRaw] = useState<Record<string, string>>(() =>
    Object.fromEntries(tool.fields.map((f) => [f.key, String(f.value)]))
  );

  const values: Record<string, number> = {};
  const errors: Record<string, string> = {};
  for (const f of tool.fields) {
    const text = raw[f.key].replace(/[$,%\s]/g, "");
    const n = text === "" && f.optional ? 0 : Number(text);
    const min = f.min ?? 0;
    const max = f.max ?? 100_000_000;
    if ((text === "" && !f.optional) || !Number.isFinite(n)) errors[f.key] = "Enter a number.";
    else if (n < min || n > max)
      errors[f.key] = `Enter a value from ${min.toLocaleString("en-US")} to ${max.toLocaleString("en-US")}.`;
    else if (f.whole && !Number.isInteger(n)) errors[f.key] = "Enter a whole number.";
    values[f.key] = n;
  }
  const valid = Object.keys(errors).length === 0;
  const result = valid ? tool.compute(values) : null;

  const inputClass =
    "w-full p-3 rounded-xl border focus:border-[#1D87A1] focus:ring-2 focus:ring-[#1D87A1]/20 outline-none transition";

  return (
    <section className="w-full bg-gradient-to-r from-[#1D87A1] via-[#30ACBF] to-[#2D89A1] py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 md:p-10">
          <Link
            href="/mortgage-Calculators"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1D87A1] hover:underline mb-6"
          >
            <ArrowLeft size={16} /> All calculators
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-[#1D87A1] mb-3">{title}</h1>
          <p className="text-gray-600 text-sm leading-relaxed mb-8 max-w-3xl">{details}</p>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-3">
              <p className="text-xs text-gray-500 mb-4">
                The figures shown are examples only. Replace them with your own.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tool.fields.map((f) => {
                  const id = `calc-${f.key}`;
                  return (
                    <div key={f.key} className="space-y-1">
                      <label htmlFor={id} className="block text-sm font-medium text-[#1D87A1]">
                        {f.label}
                        {f.unit && <span className="text-gray-500 font-normal"> ({f.unit})</span>}
                      </label>
                      {f.options ? (
                        <select
                          id={id}
                          value={raw[f.key]}
                          onChange={(e) => setRaw({ ...raw, [f.key]: e.target.value })}
                          className={`${inputClass} border-gray-200`}
                        >
                          {f.options.map((o) => (
                            <option key={o.value} value={o.value}>
                              {o.label}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          id={id}
                          type="text"
                          inputMode="decimal"
                          autoComplete="off"
                          value={raw[f.key]}
                          onChange={(e) => setRaw({ ...raw, [f.key]: e.target.value })}
                          aria-invalid={Boolean(errors[f.key])}
                          aria-describedby={errors[f.key] ? `${id}-error` : undefined}
                          className={`${inputClass} ${errors[f.key] ? "border-red-400" : "border-gray-200"}`}
                        />
                      )}
                      {errors[f.key] && (
                        <p id={`${id}-error`} className="text-xs text-red-600">
                          {errors[f.key]}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-2 bg-[#F8FAFB] rounded-2xl p-6" aria-live="polite">
              {!result ? (
                <p className="text-sm text-gray-600">Correct the highlighted fields to see your results.</p>
              ) : result.error ? (
                <p className="text-sm text-red-700">{result.error}</p>
              ) : (
                <>
                  <p className="text-sm text-gray-600">{result.label}</p>
                  <p data-testid="calc-headline" className="text-3xl font-extrabold text-[#1D87A1] mb-4 break-words">
                    {result.value}
                  </p>
                  <dl className="divide-y divide-gray-200">
                    {result.rows.map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-4 py-2 text-sm">
                        <dt className="text-gray-600">{label}</dt>
                        <dd className="text-gray-800 font-semibold text-right">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="text-xs text-gray-500 leading-relaxed mt-4">{tool.note}</p>
                </>
              )}
            </div>
          </div>

          <p className="text-xs text-gray-500 leading-relaxed mt-10 pt-6 border-t border-gray-200">
            * Results are hypothetical and may not be accurate. This is not a
            commitment to lend nor a preapproval. Consult a financial
            professional for full details.
          </p>
        </div>
      </div>
    </section>
  );
}
