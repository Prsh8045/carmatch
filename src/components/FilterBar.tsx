"use client";

export interface FilterState {
  search: string;
  fuelType: string;
  bodyType: string;
  minPrice: string;
  maxPrice: string;
  minSeats: string;
  minSafety: string;
}

export const defaultFilters: FilterState = {
  search: "",
  fuelType: "Any",
  bodyType: "Any",
  minPrice: "",
  maxPrice: "",
  minSeats: "",
  minSafety: "",
};

export function FilterBar({
  filters,
  onChange,
  onReset,
}: {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  onReset: () => void;
}) {
  const set = (key: keyof FilterState, value: string) =>
    onChange({ ...filters, [key]: value });

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <input
          type="search"
          placeholder="Search brand, model..."
          value={filters.search}
          onChange={(e) => set("search", e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2 lg:col-span-4"
        />
        <select
          value={filters.fuelType}
          onChange={(e) => set("fuelType", e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="Any">Any fuel</option>
          <option value="Petrol">Petrol</option>
          <option value="Diesel">Diesel</option>
          <option value="Electric">Electric</option>
          <option value="CNG">CNG</option>
        </select>
        <select
          value={filters.bodyType}
          onChange={(e) => set("bodyType", e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="Any">Any body</option>
          <option value="Hatchback">Hatchback</option>
          <option value="Sedan">Sedan</option>
          <option value="SUV">SUV</option>
          <option value="MUV">MUV</option>
        </select>
        <input
          type="number"
          placeholder="Min price (₹)"
          value={filters.minPrice}
          onChange={(e) => set("minPrice", e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          type="number"
          placeholder="Max price (₹)"
          value={filters.maxPrice}
          onChange={(e) => set("maxPrice", e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <select
          value={filters.minSeats}
          onChange={(e) => set("minSeats", e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="">Any seats</option>
          <option value="5">5+ seats</option>
          <option value="7">7 seats</option>
        </select>
        <select
          value={filters.minSafety}
          onChange={(e) => set("minSafety", e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="">Any safety</option>
          <option value="3">3+ stars</option>
          <option value="4">4+ stars</option>
          <option value="5">5 stars</option>
        </select>
        <button
          type="button"
          onClick={onReset}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
        >
          Reset filters
        </button>
      </div>
    </div>
  );
}
