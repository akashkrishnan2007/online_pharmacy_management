import React, { useState, useEffect } from "react";
import { getAllMedicines, addMedicine, deleteMedicine } from "../components/medicinesDB";
import "../styles/Admin.css";

const FALLBACK_IMAGE = "https://cdn-icons-png.flaticon.com/512/2913/2913133.png";

function Admin() {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    desc: "",
    price: "",
    category: ""
  });

  const [medicines, setMedicines] = useState([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    setMedicines(getAllMedicines());
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.desc || !formData.category) {
      showToastMsg("Please fill all required fields!");
      return;
    }
    const newMedicine = {
      name: formData.name,
      image: formData.image.trim() || FALLBACK_IMAGE,
      desc: formData.desc,
      price: parseFloat(formData.price),
      category: formData.category
    };
    addMedicine(newMedicine);
    showToastMsg(`${newMedicine.name} added successfully!`);
    setFormData({ name: "", image: "", desc: "", price: "", category: "" });
    setMedicines(getAllMedicines());
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      deleteMedicine(id);
      showToastMsg(`${name} deleted successfully!`);
      setMedicines(getAllMedicines());
    }
  };

  const showToastMsg = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">Admin Panel - Manage Medicines</h1>

      {/* Toast Notification */}
      {showToast && (
        <div className="toast-notification">
          <span>✓</span> {toastMessage}
        </div>
      )}

      <div className="admin-content">
        {/* Add Medicine Form */}
        <div className="form-section">
          <h2>Add New Medicine</h2>
          <form onSubmit={handleSubmit} className="medicine-form">

            <div className="form-group">
              <label>Medicine Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter medicine name"
                required
              />
            </div>

            <div className="form-group">
              <label>Image URL</label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="Enter image URL or leave empty"
              />
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="desc"
                value={formData.desc}
                onChange={handleChange}
                placeholder="Enter medicine description"
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label>Price ($) *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price"
                min="0"
                step="0.01"
                required
              />
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Pain Relief">Pain Relief</option>
                <option value="Vitamins">Vitamins</option>
                <option value="Antibiotics">Antibiotics</option>
                <option value="Cold & Flu">Cold & Flu</option>
                <option value="Diabetes">Diabetes</option>
                <option value="Allergy">Allergy</option>
                <option value="Digestive">Digestive</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <button type="submit" className="submit-btn">Add Medicine</button>
          </form>
        </div>

        {/* Medicines List */}
        <div className="medicines-list-section">
          <h2>All Medicines ({medicines.length})</h2>
          <div className="medicines-table">
            {medicines.length === 0 ? (
              <p className="no-medicines">No medicines available</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {medicines.map((med) => (
                    <tr key={med.id}>
                      <td>{med.id}</td>
                      <td>
                        <img
                          src={med.image}
                          alt={med.name}
                          className="table-img"
                          onError={(e) => { e.target.src = FALLBACK_IMAGE; }}
                        />
                      </td>
                      <td>{med.name}</td>
                      <td><span className="category-badge">{med.category}</span></td>
                      <td>${med.price}</td>
                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(med.id, med.name)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin;
