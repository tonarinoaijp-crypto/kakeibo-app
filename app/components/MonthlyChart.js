'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const INCOME_CATEGORY = '収入';

export default function MonthlyChart({ records }) {
  const monthMap = {};
  for (const r of records) {
    const month = String(r.date).slice(0, 7);
    if (!monthMap[month]) monthMap[month] = { income: 0, expense: 0 };
    if (r.category === INCOME_CATEGORY) {
      monthMap[month].income += Number(r.amount || 0);
    } else {
      monthMap[month].expense += Number(r.amount || 0);
    }
  }

  const months = Object.keys(monthMap).sort();
  if (months.length === 0) return null;

  const data = {
    labels: months,
    datasets: [
      {
        label: '収入',
        data: months.map((m) => monthMap[m].income),
        backgroundColor: '#1565c0',
        borderRadius: 4,
      },
      {
        label: '支出',
        data: months.map((m) => monthMap[m].expense),
        backgroundColor: '#c62828',
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: {
        display: true,
        text: '月別収支グラフ',
        font: { size: 16, weight: 'bold' },
        color: '#1a1a1a',
        padding: { bottom: 16 },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => ` ${ctx.dataset.label}: ¥${ctx.parsed.y.toLocaleString()}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => `¥${value.toLocaleString()}`,
        },
      },
    },
  };

  return <Bar data={data} options={options} />;
}
