import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import LoanForm from "./pages/LoanForm";
import Results from "./pages/Results";
import About from "./pages/About";
import Calculator from "./pages/Calculator"; 
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/loan-form" element={<LoanForm />} />
        <Route path="/results" element={<Results />} />
        <Route path="/about" element={<About />} />
        <Route path="/calculator" element={<Calculator />} /> 
      </Routes>
    </Router>
  );
}

export default App;
