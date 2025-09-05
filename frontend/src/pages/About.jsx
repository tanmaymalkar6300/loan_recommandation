import React from "react";

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        {/* Heading */}
        <h2 className="text-3xl font-bold text-blue-700 text-center mb-4">
          About This Project
        </h2>
        <p className="text-gray-700 text-lg text-center mb-8">
          This project is a{" "}
          <strong className="text-blue-600">
            Personalized Loan Recommendation System
          </strong>{" "}
          built using <span className="font-medium">React</span>.  
          The goal is to provide customers with customized loan options based on their{" "}
          <em>financial profile</em> and <em>preferences</em>.
        </p>

        {/* Features */}
        <h3 className="text-2xl font-semibold text-blue-600 mb-3">Key Features</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>✅ Real-time eligibility check (income, credit score, history)</li>
          <li>✅ Loan EMI calculator with dynamic updates</li>
          <li>✅ Interest rate comparison across multiple lenders</li>
          <li>✅ Risk analysis score to estimate repayment chances</li>
          <li>✅ Personalized notifications and reminders</li>
          <li>✅ What-if scenario analysis (tenure/amount change)</li>
          <li>✅ Future scope: AI/ML-based loan recommendation</li>
          <li>✅ Document checklist for easy loan application</li>
        </ul>

        {/* Tech Stack */}
        <h3 className="text-2xl font-semibold text-blue-600 mt-8 mb-3">
          Technology Stack
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-gray-700">
          <li>⚛️ React (Frontend)</li>
          <li>🎨 Tailwind CSS (UI Styling)</li>
          <li>🛠️ Vite (Bundler)</li>
          <li>🌐 React Router (Navigation)</li>
          <li>📊 Future: Node.js + Express + MongoDB (Backend & DB)</li>
        </ul>

        {/* Vision */}
        <h3 className="text-2xl font-semibold text-blue-600 mt-8 mb-3">Vision</h3>
        <p className="text-gray-700 leading-relaxed">
          The vision of this system is to make{" "}
          <strong className="text-blue-600">loan selection smarter and hassle-free</strong>.  
          By combining financial data with advanced algorithms, it can guide users towards
          the best financial decision, potentially making it unique enough for{" "}
          <span className="font-medium">patenting in the future</span>.
        </p>
      </div>
    </div>
  );
}

export default About;
