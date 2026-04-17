// Centralized Medicine Database
// This file manages all medicine data and provides helper functions

const initialMedicines = [

  { 
    id: 1,
    name: "Paracetamol",
    price: 10,
    desc: "Effective pain relief and fever reducer.",
    image: "/Paracetamol.jpg",
    category: "Pain Relief"
  },

  { 
    id: 2,
    name: "Vitamin C",
    price: 8,
    desc: "Boosts immunity and supports skin health.",
    image: "/Vitamin C.webp",
    category: "Vitamins"
  },

  { 
    id: 3,
    name: "Cough Syrup",
    price: 12,
    desc: "Relieves throat irritation and dry cough.",
    image: "/Cough Syrup.jpg",
    category: "Cold & Flu"
  },

  { 
    id: 4,
    name: "Insulin",
    price: 20,
    desc: "Essential for managing blood sugar levels.",
    image: "/Insulin.webp",
    category: "Diabetes"
  },

  { 
    id: 5,
    name: "Amoxicillin",
    price: 15,
    desc: "Used to treat various bacterial infections.",
    image: "/Amoxicillin.png",
    category: "Antibiotics"
  },

  { 
    id: 6,
    name: "Ibuprofen",
    price: 9,
    desc: "Reduces inflammation and treats body aches.",
    image: "/Ibuprofen.jpg",
    category: "Pain Relief"
  },

  { 
    id: 7,
    name: "Cetirizine",
    price: 7,
    desc: "Provides relief from allergies and hay fever.",
    image: "/Cetirizine.jpg",
    category: "Allergy"
  },

  { 
    id: 8,
    name: "Metformin",
    price: 11,
    desc: "Helps control blood sugar levels in type 2 diabetes.",
    image: "/Metformin.jpg",
    category: "Diabetes"
  },

  { 
    id: 9,
    name: "Aspirin",
    price: 6,
    desc: "Blood thinner and mild pain reliever.",
    image: "/Aspirin.jpg",
    category: "Pain Relief"
  },

  { 
    id: 10,
    name: "Azithromycin",
    price: 18,
    desc: "Powerful antibiotic for respiratory infections.",
    image: "/Azithromycin.jpg",
    category: "Antibiotics"
  },

  { 
    id: 11,
    name: "Loperamide",
    price: 10,
    desc: "Used to treat sudden diarrhea effectively.",
    image: "/Loperamide.jpg",
    category: "Digestive"
  },

  { 
    id: 12,
    name: "Omeprazole",
    price: 14,
    desc: "Treats heartburn and stomach acid issues.",
    image: "/Omeprazole.jpg",
    category: "Digestive"
  },

  { 
    id: 13,
    name: "Multivitamin",
    price: 22,
    desc: "Daily supplement for overall health and energy.",
    image: "/Multivitamin.webp",
    category: "Vitamins"
  },

  { 
    id: 14,
    name: "B-Complex",
    price: 12,
    desc: "Supports nerve function and metabolism.",
    image: "/B-Complex.jpg",
    category: "Vitamins"
  },

  { 
    id: 15,
    name: "Diclofenac Gel",
    price: 13,
    desc: "Topical gel for joint and muscle pain relief.",
    image: "/Diclofenac Gel.png",
    category: "Pain Relief"
  },

  { 
    id: 16,
    name: "Ciprofloxacin",
    price: 16,
    desc: "Broad-spectrum antibiotic for bacterial infections.",
    image: "/Ciprofloxacin.png",
    category: "Antibiotics"
  },

  { 
    id: 17,
    name: "Vitamin D3",
    price: 9,
    desc: "Essential for bone health and calcium absorption.",
    image: "/Vitamin D.jpg",
    category: "Vitamins"
  },

  { 
    id: 18,
    name: "Loratadine",
    price: 8,
    desc: "Non-drowsy allergy relief for 24 hours.",
    image: "/Loratadine.jpeg",
    category: "Allergy"
  },

  { 
    id: 19,
    name: "Ranitidine",
    price: 11,
    desc: "Reduces stomach acid and treats ulcers.",
    image: "/Ranitidine.jpg",
    category: "Digestive"
  },

  { 
    id: 20,
    name: "Naproxen",
    price: 10,
    desc: "Long-lasting pain relief for arthritis and inflammation.",
    image: "/Naproxen.jpg",
    category: "Pain Relief"
  },

  { 
    id: 21,
    name: "Prednisone",
    price: 14,
    desc: "Corticosteroid for inflammation and immune conditions.",
    image: "/Prednisone.webp",
    category: "Other"
  },

  { 
    id: 22,
    name: "Zinc Supplement",
    price: 7,
    desc: "Boosts immune system and wound healing.",
    image: "/Zinc Supplement.jpg",
    category: "Vitamins"
  },

  { 
    id: 23,
    name: "Dextromethorphan",
    price: 9,
    desc: "Cough suppressant for dry, persistent cough.",
    image: "/Dextromethorphan.jpeg",
    category: "Cold & Flu"
  },

  { 
    id: 24,
    name: "Glipizide",
    price: 13,
    desc: "Helps control blood sugar in type 2 diabetes.",
    image: "/Glipizide.jpg",
    category: "Diabetes"
  },

  { 
    id: 25,
    name: "Diphenhydramine",
    price: 8,
    desc: "Antihistamine for allergies and sleep aid.",
    image: "/Diphenhydramine.jpg",
    category: "Allergy"
  },

  { 
    id: 26,
    name: "Ozempic",
    price: 35,
    desc: "Injectable medication for type 2 diabetes and weight management.",
    image: "/Ozempic.jpg",
    category: "Diabetes"
  }

];


// Load medicines
export const loadMedicines = (force = false) => {
  if (!force) {
    const saved = localStorage.getItem("pharmaAllMedicines");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.length >= initialMedicines.length) {
        return parsed;
      }
    }
  }
  // Always reset if saved data is outdated
  localStorage.setItem("pharmaAllMedicines", JSON.stringify(initialMedicines));
  return initialMedicines;
};


// Save medicines
export const saveMedicines = (medicines) => {
  localStorage.setItem(
    "pharmaAllMedicines",
    JSON.stringify(medicines)
  );
};


// Get all medicines
export const getAllMedicines = () => loadMedicines();


// Add medicine
export const addMedicine = (medicine) => {

  const medicines = loadMedicines();

  const newId =
    Math.max(...medicines.map((m) => m.id), 0) + 1;

  const newMedicine = {
    ...medicine,
    id: newId
  };

  medicines.push(newMedicine);

  saveMedicines(medicines);

  return newMedicine;
};


// Delete medicine
export const deleteMedicine = (id) => {

  const medicines = loadMedicines();

  const filtered = medicines.filter(
    (med) => med.id !== id
  );

  saveMedicines(filtered);

  return filtered;
};