import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import styles from "../PagesStyles/TemperatureChart.module.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function TemperatureChart({ weather }) {
  const data = {
    labels: weather.hourlyTemperature.map((item) => item.time),
    datasets: [
      {
        label: "Temperatura (°C)",
        data: weather.hourlyTemperature.map((item) => item.temp),
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "rgb(59, 130, 246)",
        pointBorderColor: "white",
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        labels: { font: { size: 14, weight: "bold" } },
      },
      title: {
        display: true,
        text: `Variação de Temperatura - ${weather.city}`,
        font: { size: 18, weight: "bold" },
        padding: 20,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: { color: "rgba(0, 0, 0, 0.1)" },
        ticks: {
          callback: (v) => v + "°C",
          font: { size: 12 },
        },
      },
      x: {
        grid: { color: "rgba(0, 0, 0, 0.1)" },
        ticks: { font: { size: 12 } },
      },
    },
    interaction: { intersect: false, mode: "index" },
    elements: { point: { hoverBackgroundColor: "rgb(59, 130, 246)" } },
  };

  return (
    <div className={styles.chartWrapper}>
      <Line data={data} options={options} />
    </div>
  );
}
