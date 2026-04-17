const sequelize = require('./config/db');
const Medicine = require('./models/Medicine');
const User = require('./models/User');
const Cart = require('./models/Cart');
const Order = require('./models/Order');

const medicines = [
  { name: "Paracetamol",      price: 10, desc: "Effective pain relief and fever reducer.",                  image: "/Paracetamol.jpg",       category: "Pain Relief" },
  { name: "Vitamin C",        price: 8,  desc: "Boosts immunity and supports skin health.",                 image: "/Vitamin C.webp",         category: "Vitamins" },
  { name: "Cough Syrup",      price: 12, desc: "Relieves throat irritation and dry cough.",                 image: "/Cough Syrup.jpg",        category: "Cold & Flu" },
  { name: "Insulin",          price: 20, desc: "Essential for managing blood sugar levels.",                image: "/Insulin.webp",           category: "Diabetes" },
  { name: "Amoxicillin",      price: 15, desc: "Used to treat various bacterial infections.",               image: "/Amoxicillin.png",        category: "Antibiotics" },
  { name: "Ibuprofen",        price: 9,  desc: "Reduces inflammation and treats body aches.",               image: "/Ibuprofen.jpg",          category: "Pain Relief" },
  { name: "Cetirizine",       price: 7,  desc: "Provides relief from allergies and hay fever.",             image: "/Cetirizine.jpg",         category: "Allergy" },
  { name: "Metformin",        price: 11, desc: "Helps control blood sugar levels in type 2 diabetes.",      image: "/Metformin.jpg",          category: "Diabetes" },
  { name: "Aspirin",          price: 6,  desc: "Blood thinner and mild pain reliever.",                     image: "/Aspirin.jpg",            category: "Pain Relief" },
  { name: "Azithromycin",     price: 18, desc: "Powerful antibiotic for respiratory infections.",           image: "/Azithromycin.jpg",       category: "Antibiotics" },
  { name: "Loperamide",       price: 10, desc: "Used to treat sudden diarrhea effectively.",                image: "/Loperamide.jpg",         category: "Digestive" },
  { name: "Omeprazole",       price: 14, desc: "Treats heartburn and stomach acid issues.",                 image: "/Omeprazole.jpg",         category: "Digestive" },
  { name: "Multivitamin",     price: 22, desc: "Daily supplement for overall health and energy.",           image: "/Multivitamin.webp",      category: "Vitamins" },
  { name: "B-Complex",        price: 12, desc: "Supports nerve function and metabolism.",                   image: "/B-Complex.jpg",          category: "Vitamins" },
  { name: "Diclofenac Gel",   price: 13, desc: "Topical gel for joint and muscle pain relief.",             image: "/Diclofenac Gel.png",     category: "Pain Relief" },
  { name: "Ciprofloxacin",    price: 16, desc: "Broad-spectrum antibiotic for bacterial infections.",       image: "/Ciprofloxacin.png",      category: "Antibiotics" },
  { name: "Vitamin D3",       price: 9,  desc: "Essential for bone health and calcium absorption.",         image: "/Vitamin D.jpg",          category: "Vitamins" },
  { name: "Loratadine",       price: 8,  desc: "Non-drowsy allergy relief for 24 hours.",                   image: "/Loratadine.jpeg",        category: "Allergy" },
  { name: "Ranitidine",       price: 11, desc: "Reduces stomach acid and treats ulcers.",                   image: "/Ranitidine.jpg",         category: "Digestive" },
  { name: "Naproxen",         price: 10, desc: "Long-lasting pain relief for arthritis and inflammation.",  image: "/Naproxen.jpg",           category: "Pain Relief" },
  { name: "Prednisone",       price: 14, desc: "Corticosteroid for inflammation and immune conditions.",    image: "/Prednisone.webp",        category: "Other" },
  { name: "Zinc Supplement",  price: 7,  desc: "Boosts immune system and wound healing.",                   image: "/Zinc Supplement.jpg",    category: "Vitamins" },
  { name: "Dextromethorphan", price: 9,  desc: "Cough suppressant for dry, persistent cough.",              image: "/Dextromethorphan.jpeg",  category: "Cold & Flu" },
  { name: "Glipizide",        price: 13, desc: "Helps control blood sugar in type 2 diabetes.",             image: "/Glipizide.jpg",          category: "Diabetes" },
  { name: "Diphenhydramine",  price: 8,  desc: "Antihistamine for allergies and sleep aid.",                image: "/Diphenhydramine.jpg",    category: "Allergy" },
  { name: "Ozempic",           price: 35, desc: "Injectable medication for type 2 diabetes and weight management.", image: "/Ozempic.jpg",        category: "Diabetes" },
];

const seed = async () => {
  try {
    // Sync all tables
    await sequelize.sync({ alter: true });
    console.log('Tables synced');

    // Insert medicines (skip if already exist)
    const existing = await Medicine.count();
    if (existing === 0) {
      await Medicine.bulkCreate(medicines);
      console.log('25 medicines inserted into database');
    } else {
      console.log(`Medicines already exist (${existing} records) — skipping`);
    }

    console.log('Seed completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
};

seed();
