import { Pie } from "react-chartjs-2";
import { Chart as chartjs, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getTrips } from "../utils/storage";

chartjs.register(ArcElement, Tooltip, Legend, ChartDataLabels);

function Summary() {
  const [searchParams] = useSearchParams();
  const tripId = searchParams.get("tripId");
  const [trip, setTrip] = useState<any>(null);

  useEffect(() => {
    const trips = getTrips();
    const t = trips.find((x: any) => x.id === tripId);
    if (t) setTrip(t);
  }, [tripId]);

  if (!trip) return <div>Loading...</div>;

  // Total spent by each member
  const memberTotals = trip.members.map((m: any) => m.total);

  // Total trip cost
  const totalTrip = memberTotals.reduce((a: number, b: number) => a + b, 0);

  // Average per person
  const avg = totalTrip / trip.members.length;

  // Settlements calculation
  type Settlement = { from: string; to: string; amount: number };
  const settlements: Settlement[] = [];
  // Split members into payers (spent < avg) and receivers (spent > avg)
  let creditors = trip.members
    .map((m: any) => ({ name: m.name, balance: m.total - avg }))
    .filter((m: any) => m.balance > 0)
    .sort((a: any, b: any) => b.balance - a.balance);

  let debtors = trip.members
    .map((m: any) => ({ name: m.name, balance: avg - m.total }))
    .filter((m: any) => m.balance > 0)
    .sort((a: any, b: any) => b.balance - a.balance);

  // Simple greedy settlement algorithm
  let i = 0,
    j = 0;
  while (i < debtors.length && j < creditors.length) {
    const amount = Math.min(debtors[i].balance, creditors[j].balance);
    settlements.push({ from: debtors[i].name, to: creditors[j].name, amount });
    debtors[i].balance -= amount;
    creditors[j].balance -= amount;
    if (debtors[i].balance === 0) i++;
    if (creditors[j].balance === 0) j++;
  }

  // Total pie chart
  const totalData = {
    labels: trip.members.map((m: any) => m.name),
    datasets: [
      {
        data: memberTotals,
        backgroundColor: ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA336A"]
      }
    ]
  };

  // Individual pie charts for expense categories
  const categoryColors = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA336A"];

  return (
    <div className="bg-green-600 p-4">
      <h2 className="text-white text-2xl text-center mb-4">
        Total Trip Expenditure: {totalTrip}
      </h2>

      <div className="flex flex-wrap gap-4 justify-center">
        {/* Total pie chart */}
        <div className="w-[400px] h-[400px] bg-white p-2">
          <h3 className="text-center">Total Contribution</h3>
          <Pie
            data={totalData}
            options={{
              plugins: { legend: { position: "bottom" }, datalabels: { color: "#fff" } }
            }}
          />
        </div>

        {/* Individual expense breakdown charts */}
        {trip.members.map((m: any, idx: number) => {
          const data = {
            labels: ["Travel", "Food", "Hotel", "Activities", "Sightseeing"],
            datasets: [
              {
                data: [
                  m.expenses.travel,
                  m.expenses.food,
                  m.expenses.hotel,
                  m.expenses.activities,
                  m.expenses.sightseeing
                ],
                backgroundColor: categoryColors
              }
            ]
          };
          return (
            <div key={idx} className="w-[250px] h-[250px] bg-white p-2">
              <h4 className="text-center">{m.name}</h4>
              <Pie data={data} options={{ plugins: { legend: { position: "bottom" } } }} />
            </div>
          );
        })}
      </div>

      {/* Settlements Table */}
      <div className="bg-white p-4 mt-6 rounded-lg">
        <h3 className="text-xl mb-2">Settlements</h3>
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">From</th>
              <th className="border p-2">To</th>
              <th className="border p-2">Amount</th>
            </tr>
          </thead>
          <tbody>
            {settlements.map((s, idx) => (
              <tr key={idx}>
                <td className="border p-2">{s.from}</td>
                <td className="border p-2">{s.to}</td>
                <td className="border p-2">{s.amount.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Summary;