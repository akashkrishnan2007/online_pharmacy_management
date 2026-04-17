import React, { useContext, useState, useEffect } from "react";
import { CartContext } from "../pages/CartContext";
import { getAllMedicines } from "../components/medicinesDB";
import "../styles/Medicines.css";

function Medicines() {
  const { addToCart } = useContext(CartContext);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/medicines")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setMedicines(data);
        } else {
          setMedicines(getAllMedicines());
        }
      })
      .catch(() => {
        setMedicines(getAllMedicines());
      });
  }, []);

  const handleAddToCart = (med) => {
    addToCart(med);
    setToastMessage(`${med.name} added to cart successfully!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="medicines-container">
      <h2 className="page-title">Available Medicines</h2>

      {showToast && (
        <div className="toast-notification">
          <span>✓</span> {toastMessage}
        </div>
      )}

      <div className="medicines-grid">
        {medicines.map((med) => (
          <div key={med.id} className="medicine-card">
            <div className="medicine-img-container">
              <img
                src={med.image}
                alt={med.name}
                className="medicine-image"
                onError={(e) => { e.target.src = "https://cdn-icons-png.flaticon.com/512/2913/2913133.png"; }}
              />
            </div>
            <div className="medicine-info">
              <h3>{med.name}</h3>
              <p>{med.desc}</p>
              <div className="card-footer">
                <span className="price">${med.price}</span>
                <button className="add-btn" onClick={() => handleAddToCart(med)}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Medicines;
