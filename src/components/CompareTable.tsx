import { formatPrice } from "@/lib/utils";

interface CompareCar {
  id: string;
  name: string;
  brand: string;
  price: number;
  fuelType: string;
  seats: number;
  mileage: number;
  safetyRating: number;
  bodyType: string;
  year: number;
  features: string[];
  avgRating?: number;
}

const rows: { label: string; key: keyof CompareCar | "features" }[] = [
  { label: "Price", key: "price" },
  { label: "Fuel", key: "fuelType" },
  { label: "Body", key: "bodyType" },
  { label: "Seats", key: "seats" },
  { label: "Mileage (km/l)", key: "mileage" },
  { label: "Safety", key: "safetyRating" },
  { label: "Year", key: "year" },
  { label: "Rating", key: "avgRating" },
  { label: "Features", key: "features" },
];

export function CompareTable({ cars }: { cars: CompareCar[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full min-w-[600px] text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            <th className="p-4 font-medium text-slate-500">Spec</th>
            {cars.map((car) => (
              <th key={car.id} className="p-4 font-semibold text-slate-900">
                {car.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-slate-100">
              <td className="p-4 font-medium text-slate-600">{row.label}</td>
              {cars.map((car) => (
                <td key={car.id} className="p-4 text-slate-800">
                  {row.key === "price" && formatPrice(car.price)}
                  {row.key === "mileage" &&
                    (car.fuelType === "Electric" ? "N/A (EV)" : `${car.mileage} km/l`)}
                  {row.key === "safetyRating" && `${car.safetyRating}/5`}
                  {row.key === "avgRating" &&
                    (car.avgRating ? `${car.avgRating.toFixed(1)} ★` : "—")}
                  {row.key === "features" && (
                    <ul className="list-inside list-disc text-xs">
                      {car.features.slice(0, 4).map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  )}
                  {![
                    "price",
                    "mileage",
                    "safetyRating",
                    "avgRating",
                    "features",
                  ].includes(row.key) &&
                    String(car[row.key as keyof CompareCar] ?? "—")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
