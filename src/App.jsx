import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Services from "./pages/Services/Services.jsx";
import Contact from "./pages/Contact/Contact.jsx";

import Navbar from "./components/layout/Navbar/Navbar";
import Footer from "./components/layout/Footer/Footer";
import Careers from "./pages/Careers/Careers.jsx";
import Products from "./pages/Products/Products.jsx";
import RideWithWawa from "./pages/Products/RideWithWawa/RideWithWawa.jsx";
import FoodMarketBusiness from "./pages/Products/FoodMarketBusiness/FoodMarketBusiness.jsx";
import About from "./pages/About/About.jsx";
import ScrollToTop from "./components/common/ScrollToTop";
import TopBar from "./components/layout/TopBar/TopBar";
function App() {
  return (
    <BrowserRouter>

      <ScrollToTop />

      <div className="app-container">
        <TopBar />

        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/food-market-business" element={<FoodMarketBusiness />} />
            <Route path="/products/ride-with-wawa" element={<RideWithWawa />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;