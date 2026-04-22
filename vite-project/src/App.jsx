import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="page-wrapper">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Add more routes here as you build more pages, e.g.:
              <Route path="/shop"    element={<Shop />} />
              <Route path="/about"  element={<About />} />
              <Route path="/cart"   element={<Cart />} />
              <Route path="/contact" element={<Contact />} />
          */}
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
