import React from "react";
import { useLocation, Link } from "react-router-dom";

function Results() {
  const location = useLocation();
  let { formData, recommendation } = location.state || {};

  // ✅ Fallback: load from localStorage if refreshed
  if (!formData) {
    const savedData = localStorage.getItem("loanFormData");
    if (savedData) {
      formData = JSON.parse(savedData);
    }
  }

  if (!formData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">
            No results available
          </h2>
          <p className="text-gray-600 mb-6">
            Please fill out the loan form first.
          </p>
          <Link
            to="/loan-form"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            Go to Loan Form
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-2xl p-8">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-8">
          Loan Recommendation Results
        </h2>

        {/* Applicant Details */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Applicant Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(formData).map(([key, value]) => (
              <div
                key={key}
                className="p-3 bg-gray-50 rounded-lg border border-gray-200"
              >
                <span className="font-medium text-gray-700">{key}: </span>
                <span className="text-gray-900">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendation */}
        <div className="mb-8 p-6 bg-gradient-to-r from-green-50 to-green-100 border border-green-300 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-green-800 mb-2">
            Recommendation
          </h3>
          {recommendation ? (
            <p className="text-green-900 text-lg">{recommendation}</p>
          ) : (
            <p className="text-gray-600">No recommendation generated yet.</p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-6">
          <Link
            to="/loan-form"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            Back to Loan Form
          </Link>
          <Link
            to="/"
            className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg shadow hover:bg-gray-300 transition"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Results;
