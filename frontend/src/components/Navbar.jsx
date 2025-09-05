import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-blue-800 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Brand / Logo */}
        <Link 
          to="/" 
          className="text-2xl font-bold text-white tracking-wide"
        >
          Loan Recommender
        </Link>

        {/* Menu Links */}
        <div className="flex space-x-6">
          <Link 
            to="/" 
            className="text-white hover:text-green-300 font-medium transition"
          >
            Home
          </Link>
          <Link 
            to="/loan-form" 
            className="text-white hover:text-green-300 font-medium transition"
          >
            Loan Form
          </Link>
          <Link 
            to="/results" 
            className="text-white hover:text-green-300 font-medium transition"
          >
            Results
          </Link>
          <Link 
            to="/about" 
            className="text-white hover:text-green-300 font-medium transition"
          >
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
