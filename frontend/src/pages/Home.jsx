import React from "react";
import { Link } from "react-router-dom";
import { FaPiggyBank, FaInfoCircle, FaCalculator } from "react-icons/fa";

function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
      {/* Hero Card */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl shadow-2xl p-10 text-center max-w-3xl">
        
        {/* Icon */}
        <FaPiggyBank className="text-5xl mx-auto mb-4" />
        
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Welcome to the Personalized Loan Recommender
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-lg md:text-xl opacity-90 leading-relaxed">
          Get smart and personalized loan recommendations based on your{" "}
          <span className="font-semibold">income, credit score, financial history, and preferences</span>.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap gap-6 justify-center">
          <Link
            to="/loan-form"
            className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-lg transition transform hover:scale-105"
          >
            Apply for a Loan
          </Link>

          <Link
            to="/about"
            className="px-6 py-3 bg-white text-blue-700 hover:bg-gray-100 rounded-lg shadow-lg flex items-center gap-2 transition transform hover:scale-105"
          >
            <FaInfoCircle /> Learn More
          </Link>

          <Link
            to="/calculator"
            className="px-6 py-3 bg-yellow-400 hover:bg-yellow-500 text-gray-900 rounded-lg shadow-lg flex items-center gap-2 transition transform hover:scale-105"
          >
            <FaCalculator /> Calculate Loan Payment
          </Link>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="mt-16 text-center max-w-2xl">
        <h2 className="text-2xl font-bold text-gray-800">Why Choose Us?</h2>
        <p className="mt-4 text-gray-600 leading-relaxed">
          Our AI-powered system evaluates your financial profile and matches 
          you with the best loan options to suit your needs. Secure, fast, and 
          tailored for you.
        </p>
      </div>
    </div>
  );
}

export default Home;
