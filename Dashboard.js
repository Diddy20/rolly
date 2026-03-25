import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Dashboard() {

  const data = {
    labels: ["Jan", "Feb", "Mar"],
    datasets: [
      {
        label: "Income",
        data: [5000, 7000, 9000],
        borderColor: "green",
      },
      {
        label: "Expenses",
        data: [3000, 4000, 5000],
        borderColor: "red",
      }
    ]
  };

  return (
    <div>

      <h1 style={{ marginBottom: 20 }}>Dashboard</h1>

      {/* CARDS */}
      <div style={{ display: "flex", gap: 20, marginBottom: 30 }}>
        
        <div style={card}>
          <h3>Total Clients</h3>
          <p>12</p>
        </div>

        <div style={card}>
          <h3>Revenue</h3>
          <p>$12,000</p>
        </div>

        <div style={card}>
          <h3>Expenses</h3>
          <p>$6,000</p>
        </div>

      </div>

      {/* CHART */}
      <div style={chartBox}>
        <Line data={data} />
      </div>

    </div>
  );
}

const card = {
  background: "white",
  padding: 20,
  borderRadius: 10,
  flex: 1,
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};

const chartBox = {
  background: "white",
  padding: 20,
  borderRadius: 10
};