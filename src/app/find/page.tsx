"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FuelType, Priority } from "@/lib/types";

const PRIORITIES: { id: Priority; label: string }[] = [
  { id: "budget", label: "Lowest price" },
  { id: "mileage", label: "Fuel efficiency" },
  { id: "safety", label: "Safety" },
  { id: "space", label: "Space / seats" },
  { id: "features", label: "Features & tech" },
  { id: "performance", label: "Performance" },
];

export default function FindPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [budgetMax, setBudgetMax] = useState(1500000);
  const [fuelType, setFuelType] = useState<FuelType>("Any");
  const [minSeats, setMinSeats] = useState(5);
  const [minSafety, setMinSafety] = useState(3);
  const [minMileage, setMinMileage] = useState(15);
  const [bodyType, setBodyType] = useState("Any");
  const [priorities, setPriorities] = useState<Priority[]>(["budget", "safety"]);
  const [submitting, setSubmitting] = useState(false);

  const togglePriority = (p: Priority) => {
    setPriorities((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : prev.length < 3 ? [...prev, p] : prev
    );
  };

  const submit = async () => {
    setSubmitting(true);
    const prefs = {
      budgetMin: 300000,
      budgetMax,
      fuelType,
      minSeats,
      minSafety,
      minMileage: fuelType === "Electric" ? undefined : minMileage,
      bodyType: bodyType === "Any" ? undefined : bodyType,
      priorities,
    };
    sessionStorage.setItem("carmatch_prefs", JSON.stringify(prefs));
    router.push("/recommendations");
  };

  const steps = [
    <div key="budget" className="space-y-4">
      <h2 className="text-lg font-semibold">What&apos;s your maximum budget?</h2>
      <input
        type="range"
        min={500000}
        max={4000000}
        step={50000}
        value={budgetMax}
        onChange={(e) => setBudgetMax(Number(e.target.value))}
        className="w-full"
      />
      <p className="text-center text-2xl font-bold text-indigo-600">
        ₹{(budgetMax / 100000).toFixed(2)} Lakh
      </p>
    </div>,
    <div key="fuel" className="space-y-4">
      <h2 className="text-lg font-semibold">Preferred fuel type?</h2>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {(["Any", "Petrol", "Diesel", "Electric", "CNG"] as FuelType[]).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFuelType(f)}
            className={`rounded-lg border px-4 py-3 text-sm font-medium ${
              fuelType === f
                ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                : "border-slate-300"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
    </div>,
    <div key="needs" className="space-y-4">
      <h2 className="text-lg font-semibold">Seating & safety</h2>
      <label className="block text-sm text-slate-600">Minimum seats</label>
      <select
        value={minSeats}
        onChange={(e) => setMinSeats(Number(e.target.value))}
        className="w-full rounded-lg border border-slate-300 px-3 py-2"
      >
        <option value={5}>5 seats</option>
        <option value={7}>7 seats (family)</option>
      </select>
      <label className="block text-sm text-slate-600">Minimum safety rating</label>
      <select
        value={minSafety}
        onChange={(e) => setMinSafety(Number(e.target.value))}
        className="w-full rounded-lg border border-slate-300 px-3 py-2"
      >
        <option value={3}>3+</option>
        <option value={4}>4+</option>
        <option value={5}>5 only</option>
      </select>
      {fuelType !== "Electric" && (
        <>
          <label className="block text-sm text-slate-600">Minimum mileage (km/l)</label>
          <input
            type="number"
            value={minMileage}
            onChange={(e) => setMinMileage(Number(e.target.value))}
            className="w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </>
      )}
      <label className="block text-sm text-slate-600">Body type (optional)</label>
      <select
        value={bodyType}
        onChange={(e) => setBodyType(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-3 py-2"
      >
        <option value="Any">Any</option>
        <option value="Hatchback">Hatchback</option>
        <option value="Sedan">Sedan</option>
        <option value="SUV">SUV</option>
        <option value="MUV">MUV</option>
      </select>
    </div>,
    <div key="priorities" className="space-y-4">
      <h2 className="text-lg font-semibold">What matters most? (pick up to 3)</h2>
      <div className="grid gap-2 sm:grid-cols-2">
        {PRIORITIES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => togglePriority(p.id)}
            className={`rounded-lg border px-4 py-3 text-left text-sm font-medium ${
              priorities.includes(p.id)
                ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                : "border-slate-300"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>,
  ];

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Find My Car</h1>
        <p className="text-slate-600">Step {step + 1} of {steps.length}</p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full bg-indigo-600 transition-all"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        {steps[step]}
      </div>

      <div className="flex justify-between gap-3">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => setStep((s) => s - 1)}
          className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium disabled:opacity-40"
        >
          Back
        </button>
        {step < steps.length - 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s + 1)}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={submitting || priorities.length === 0}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {submitting ? "Scoring..." : "Get recommendations"}
          </button>
        )}
      </div>
    </div>
  );
}
