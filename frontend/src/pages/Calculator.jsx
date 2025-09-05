import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, TrendingUp, FileText, Target } from "lucide-react";

export default function CalculatorPage() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(60);

  const [emi, setEmi] = useState(null);
  const [risk, setRisk] = useState(null);

  // EMI Formula
  const calculateEMI = () => {
    const monthlyRate = interestRate / 12 / 100;
    const emiValue =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) /
      (Math.pow(1 + monthlyRate, tenure) - 1);
    setEmi(emiValue.toFixed(2));
  };

  // Risk Analysis (dummy scoring logic)
  const analyzeRisk = () => {
    let score = 100;
    if (loanAmount > 1000000) score -= 20;
    if (interestRate > 10) score -= 15;
    if (tenure > 120) score -= 10;
    setRisk(score);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl w-full bg-white p-8 rounded-xl shadow-lg"
      >
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6 flex items-center justify-center gap-2">
          <Calculator className="w-8 h-8" /> SmartLoan+ Calculator
        </h2>

        {/* Loan Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Loan Amount (₹)
            </label>
            <input
              type="number"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Interest Rate (%)
            </label>
            <input
              type="number"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Tenure (Months)
            </label>
            <input
              type="number"
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-6 mb-8">
          <button
            onClick={calculateEMI}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition"
          >
            Calculate EMI
          </button>
          <button
            onClick={analyzeRisk}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-md transition"
          >
            Analyze Risk
          </button>
        </div>

        {/* Results */}
        {emi && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-blue-50 p-4 rounded-lg text-center mb-6"
          >
            <p className="text-lg font-medium text-gray-800">
              Monthly EMI:{" "}
              <span className="font-bold text-blue-700">₹ {emi}</span>
            </p>
          </motion.div>
        )}

        {risk && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-green-50 p-4 rounded-lg text-center"
          >
            <p className="text-lg font-medium text-gray-800">
              Risk Score:{" "}
              <span
                className={`font-bold ${
                  risk > 70 ? "text-green-700" : "text-red-600"
                }`}
              >
                {risk}/100
              </span>
            </p>
          </motion.div>
        )}

        {/* Future Features */}
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div className="p-4 border rounded-lg flex gap-3 items-start">
            <TrendingUp className="w-6 h-6 text-blue-600" />
            <div>
              <h4 className="font-semibold text-gray-800">Compare Lenders</h4>
              <p className="text-gray-600 text-sm">
                Future: Auto-fetch interest rates from top banks & compare EMI.
              </p>
            </div>
          </div>

          <div className="p-4 border rounded-lg flex gap-3 items-start">
            <FileText className="w-6 h-6 text-green-600" />
            <div>
              <h4 className="font-semibold text-gray-800">
                Auto Document Checklist
              </h4>
              <p className="text-gray-600 text-sm">
                Smart checklist based on loan type & risk profile.
              </p>
            </div>
          </div>

          <div className="p-4 border rounded-lg flex gap-3 items-start">
            <Target className="w-6 h-6 text-purple-600" />
            <div>
              <h4 className="font-semibold text-gray-800">Gamified Score</h4>
              <p className="text-gray-600 text-sm">
                Tips to improve approval score with progress tracking.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
