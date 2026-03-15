import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend);

export function ChartsPanel({ chartData }) {
  const barData = {
    labels: chartData.monthly.map((item) => item.month),
    datasets: [
      {
        label: "Income",
        data: chartData.monthly.map((item) => item.income),
        backgroundColor: "#2f855a"
      },
      {
        label: "Expenses",
        data: chartData.monthly.map((item) => item.expenses),
        backgroundColor: "#d14343"
      }
    ]
  };

  const doughnutData = {
    labels: chartData.categories.map((item) => item.category),
    datasets: [
      {
        data: chartData.categories.map((item) => item.amount),
        backgroundColor: ["#172033", "#27466f", "#2f855a", "#e0a100", "#d14343", "#7b879d"]
      }
    ]
  };

  return (
    <section className="content-grid">
      <div className="card">
        <h2>Monthly Cash Flow</h2>
        {chartData.monthly.length ? (
          <Bar
            data={barData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: "bottom"
                }
              }
            }}
          />
        ) : (
          <p className="empty-state">Add transactions to render monthly charts.</p>
        )}
      </div>

      <div className="card">
        <h2>Expense Categories</h2>
        {chartData.categories.length ? (
          <Doughnut
            data={doughnutData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: "bottom"
                }
              }
            }}
          />
        ) : (
          <p className="empty-state">Expense categories appear here once you log spending.</p>
        )}
      </div>
    </section>
  );
}
