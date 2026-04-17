import React, { useContext, useState } from "react";
import "../styles/Home.css";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../pages/CartContext";

function Home() {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const medicines = [
    { id: 1, name: "Paracetamol", price: 4, image: "Paracetamol.jpg" },
    { id: 2, name: "Vitamin C", price: 8, image: "Vitamin C.webp" },
    { id: 3, name: "Cough Syrup", price: 12, image: "Cough Syrup.jpg" },
    { id: 4, name: "Insulin", price: 20, image: "Insulin.webp" },
  ];

  const handleAddToCart = (med) => {
    addToCart(med);
    setToastMessage(`${med.name} added to cart!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="home-container">

      {/* Toast Notification */}
      {showToast && (
        <div className="toast-notification">
          <span>✓</span> {toastMessage}
        </div>
      )}

      {/* Hero Section */}
      <div className="hero">
        <div className="hero-center">
          <h1>WELCOME TO ONLINE PHARMA</h1>
          <p>
            Your trusted medical store. Fast delivery, genuine medicines,
            and affordable prices.
          </p>
          <button className="shop-btn" onClick={() => navigate("/medicines")}>
            Shop Medicines
          </button>
        </div>
      </div>

      {/* Featured Medicines */}
      <div className="featured">
        <h2>FEATURED MEDICINES</h2>
        <div className="medicine-grid">
          {medicines.map((med) => (
            <div className="medicine-card" key={med.id}>
              <img src={med.image} alt={med.name}
                onError={(e) => { e.target.src = "https://cdn-icons-png.flaticon.com/512/2913/2913133.png"; }}
              />
              <h4>{med.name}</h4>
              <p>${med.price}</p>
              <button onClick={() => handleAddToCart(med)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="why">
        <h2>Why Choose Us?</h2>
        <div className="why-grid">
          <div className="why-card">
            <h4>Fast Delivery</h4>
            <p>Get medicines delivered within 24 hours.</p>
          </div>
          <div className="why-card">
            <h4>Genuine Medicines</h4>
            <p>100% verified and trusted products.</p>
          </div>
          <div className="why-card">
            <h4>Best Prices</h4>
            <p>Affordable healthcare for everyone.</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;
