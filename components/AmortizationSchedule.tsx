"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { amortize, estimatePayment, type LoanInput } from "@/lib/mortgage-math";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// --- Helpers ---
const formatCurrencyFull = (value: number): string =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

interface AmortRow {
  date: string;
  principal: number;
  interest: number;
  taxesFees: number;
  balance: number;
}

// --- Main Component ---
export default function AmortizationSchedule(input: LoanInput) {
  const { price, downPaymentPercent, interestRate, term, loanType } = input;
  const [activeTab, setActiveTab] = useState("cost-breakdown");

  // Payment dates depend on today's date, so they are filled in on the client.
  const [start, setStart] = useState<Date | null>(null);
  useEffect(() => setStart(new Date()), []);

  const { schedule, loanInfo } = useMemo(() => {
    const est = estimatePayment({ price, downPaymentPercent, interestRate, term, loanType });
    const taxesFees = est.monthlyTax + est.monthlyInsurance + est.pmi;
    const schedule: AmortRow[] = amortize(est.loanAmount, interestRate, term * 12).map(
      (row, i) => ({
        ...row,
        taxesFees,
        // First payment falls next month.
        date: start
          ? new Date(start.getFullYear(), start.getMonth() + 1 + i, 1).toLocaleDateString(
              "en-US",
              { month: "short", year: "numeric" }
            )
          : "",
      })
    );
    const totalInterest = schedule.reduce((sum, r) => sum + r.interest, 0);
    return {
      schedule,
      loanInfo: {
        monthlyPI: est.principalAndInterest,
        totalInterest,
        totalPayments: est.loanAmount + totalInterest,
        payoffDate: schedule[schedule.length - 1]?.date || "—",
      },
    };
  }, [price, downPaymentPercent, interestRate, term, loanType, start]);

  // --- Chart Data for Cost Breakdown (stacked area) ---
  const costChartData = useMemo(() => {
    if (schedule.length === 0) return null;
    const step = Math.max(1, Math.floor(schedule.length / 60));
    const sampled = schedule.filter((_, i) => i % step === 0);
    const labels = sampled.map((r) => r.date);
    return {
      labels,
      datasets: [
        {
          label: "Principal",
          data: sampled.map((r) => r.principal),
          borderColor: "#1D87A1",
          backgroundColor: "rgba(29, 135, 161, 0.6)",
          fill: true,
          tension: 0.3,
          pointRadius: 0,
        },
        {
          label: "Interest",
          data: sampled.map((r) => r.interest),
          borderColor: "#30ACBF",
          backgroundColor: "rgba(48, 172, 191, 0.6)",
          fill: true,
          tension: 0.3,
          pointRadius: 0,
        },
        {
          label: "Taxes & Fees",
          data: sampled.map((r) => r.taxesFees),
          borderColor: "#2D89A1",
          backgroundColor: "rgba(45, 137, 161, 0.6)",
          fill: true,
          tension: 0.3,
          pointRadius: 0,
        },
        {
          label: "Balance",
          yAxisID: "balance",
          data: sampled.map((r) => r.balance),
          borderColor: "#FF6B6B",
          backgroundColor: "rgba(255,107,107,0)",
          borderDash: [8, 4],
          fill: false,
          tension: 0.3,
          pointRadius: 0,
          borderWidth: 2,
        },
      ],
    };
  }, [schedule]);

  // --- Chart Data for Payoff Chart (balance & cumulative) ---
  const payoffChartData = useMemo(() => {
    if (schedule.length === 0) return null;
    const step = Math.max(1, Math.floor(schedule.length / 60));
    const sampled = schedule.filter((_, i) => i % step === 0);
    const labels = sampled.map((r) => r.date);
    // Running total over every month, then sampled like the other lines.
    let cum = 0;
    const cumulativeInterest = schedule
      .map((r) => (cum += r.interest))
      .filter((_, i) => i % step === 0);

    return {
      labels,
      datasets: [
        {
          label: "Remaining Balance",
          data: sampled.map((r) => r.balance),
          borderColor: "#1D87A1",
          backgroundColor: "rgba(29,135,161,0.1)",
          fill: true,
          tension: 0.3,
          pointRadius: 0,
          borderWidth: 3,
        },
        {
          label: "Cumulative Interest",
          data: cumulativeInterest,
          borderColor: "#FF6B6B",
          backgroundColor: "rgba(255,107,107,0.1)",
          fill: true,
          tension: 0.3,
          pointRadius: 0,
          borderWidth: 2,
          borderDash: [5, 5],
        },
      ],
    };
  }, [schedule]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          usePointStyle: true,
          padding: 15,
          font: { size: 11, weight: 500 },
          color: "#4B5563",
        },
      },
      tooltip: {
        callbacks: {
          label: (ctx: any) => {
            let label = ctx.dataset.label || "";
            let value = ctx.parsed.y || 0;
            return `${label}: ${formatCurrencyFull(value)}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          maxTicksLimit: 10,
          font: { size: 9 },
          color: "#9CA3AF",
          maxRotation: 30,
        },
      },
      y: {
        grid: { color: "#F3F4F6" },
        ticks: {
          callback: (value: any) => "$" + (value / 1000).toFixed(0) + "k",
          font: { size: 10 },
          color: "#9CA3AF",
        },
      },
    },
  };

  // Monthly amounts and the balance differ by ~100x, so the balance line gets
  // its own axis on the right.
  const costChartOptions = {
    ...chartOptions,
    scales: {
      ...chartOptions.scales,
      y: {
        ...chartOptions.scales.y,
        ticks: {
          ...chartOptions.scales.y.ticks,
          callback: (value: any) => "$" + Number(value).toLocaleString("en-US"),
        },
      },
      balance: {
        ...chartOptions.scales.y,
        position: "right" as const,
        min: 0,
        grid: { drawOnChartArea: false },
      },
    },
  };

  // --- Render Tabs ---
  const renderContent = () => {
    switch (activeTab) {
      case "cost-breakdown":
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-4 border border-gray-100">
              <div className="flex flex-wrap justify-between items-center mb-4 gap-2">
                <h4 className="text-gray-700 font-semibold text-sm">Cost Breakdown</h4>
                <div className="flex flex-wrap gap-3 text-xs">
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-[#1D87A1]" /> Principal
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-[#30ACBF]" /> Interest
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-[#2D89A1]" /> Taxes & Fees
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full border-2 border-[#FF6B6B] bg-transparent" /> Balance
                  </span>
                </div>
              </div>
              <div className="h-64 sm:h-72">
                {costChartData && <Line data={costChartData} options={costChartOptions} />}
              </div>
            </div>

            {/* Summary stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#F8FAFB] rounded-xl p-3 text-center">
                <p className="text-gray-400 text-[10px] uppercase tracking-wider">Monthly P&I</p>
                <p className="text-[#1D87A1] font-bold text-base">
                  {formatCurrencyFull(loanInfo.monthlyPI)}
                </p>
              </div>
              <div className="bg-[#F8FAFB] rounded-xl p-3 text-center">
                <p className="text-gray-400 text-[10px] uppercase tracking-wider">Total Interest</p>
                <p className="text-[#1D87A1] font-bold text-base">
                  {formatCurrencyFull(loanInfo.totalInterest)}
                </p>
              </div>
              <div className="bg-[#F8FAFB] rounded-xl p-3 text-center">
                <p className="text-gray-400 text-[10px] uppercase tracking-wider">Total of {term*12} payments</p>
                <p className="text-[#1D87A1] font-bold text-base">
                  {formatCurrencyFull(loanInfo.totalPayments)}
                </p>
              </div>
              <div className="bg-[#F8FAFB] rounded-xl p-3 text-center">
                <p className="text-gray-400 text-[10px] uppercase tracking-wider">Payoff Date</p>
                <p className="text-[#1D87A1] font-bold text-base">
                  {loanInfo.payoffDate}
                </p>
              </div>
            </div>
          </div>
        );

      case "amortization-schedule":
        return (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-2 px-3 text-gray-500 font-medium text-xs uppercase tracking-wider">Date</th>
                  <th className="text-right py-2 px-3 text-gray-500 font-medium text-xs uppercase tracking-wider">Principal Paid</th>
                  <th className="text-right py-2 px-3 text-gray-500 font-medium text-xs uppercase tracking-wider">Interest Paid</th>
                  <th className="text-right py-2 px-3 text-gray-500 font-medium text-xs uppercase tracking-wider">Remaining balance</th>
                </tr>
              </thead>
              <tbody>
                {schedule.slice(0, 60).map((row, i) => (
                  <tr key={i} className={`border-b border-gray-100 ${i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}>
                    <td className="py-2 px-3 text-gray-600 font-medium text-xs">{row.date}</td>
                    <td className="py-2 px-3 text-right text-gray-700 font-medium text-xs">{formatCurrencyFull(row.principal)}</td>
                    <td className="py-2 px-3 text-right text-gray-700 font-medium text-xs">{formatCurrencyFull(row.interest)}</td>
                    <td className="py-2 px-3 text-right text-[#1D87A1] font-bold text-xs">{formatCurrencyFull(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {schedule.length > 60 && (
              <p className="text-center text-gray-400 text-xs mt-4">Showing first 60 of {schedule.length} payments</p>
            )}
          </div>
        );

      case "payoff-chart":
        return (
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-4 border border-gray-100">
              <h4 className="text-gray-700 font-semibold text-sm mb-4">Payoff Chart</h4>
              <div className="h-64 sm:h-72">
                {payoffChartData && <Line data={payoffChartData} options={chartOptions} />}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // --- Tabs ---
  const tabs = [
    { id: "cost-breakdown", label: "Cost Breakdown" },
    { id: "amortization-schedule", label: "Amortization Schedule" },
    { id: "payoff-chart", label: "Payoff Chart" },
  ];

  return (
    <section className="w-full bg-white py-2">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {/* Tabs */}
          <div className="bg-white rounded-t-2xl px-4 sm:px-6 pt-4 pb-2 border-b border-gray-200 overflow-x-auto no-scrollbar">
            <div className="flex gap-1 sm:gap-2 min-w-max">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      px-4 sm:px-6 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 whitespace-nowrap
                      ${isActive
                        ? "bg-[#1D87A1] text-white shadow-md"
                        : "text-gray-600 hover:bg-gray-100 hover:text-[#1D87A1]"
                      }
                    `}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <div className="bg-white rounded-b-2xl p-4 sm:p-6 shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}