// seed/seedProducts.js
// Sample products database la insert panna indha script run pannunga: npm run seed
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const Product = require("../models/Product");

dotenv.config();
connectDB();

const sampleProducts = [
  { name: "Red Running Shoes", description: "Comfortable running shoes for daily jogging", price: 1299, category: "Footwear", stock: 50, rating: 4.3, image: "https://via.placeholder.com/300?text=Red+Shoes" },
  { name: "Cheap Red Sneakers", description: "Budget friendly red sneakers for casual wear", price: 799, category: "Footwear", stock: 60, rating: 4.0, image: "https://via.placeholder.com/300?text=Red+Sneakers" },
  { name: "Blue Denim Jacket", description: "Stylish denim jacket for winter", price: 1999, category: "Clothing", stock: 30, rating: 4.5, image: "https://via.placeholder.com/300?text=Denim+Jacket" },
  { name: "Cotton T-Shirt", description: "Plain cotton t-shirt, everyday wear", price: 499, category: "Clothing", stock: 200, rating: 4.1, image: "https://via.placeholder.com/300?text=T-Shirt" },
  { name: "Wireless Earbuds", description: "Noise cancelling wireless earbuds", price: 2499, category: "Electronics", stock: 100, rating: 4.7, image: "https://via.placeholder.com/300?text=Earbuds" },
  { name: "Smartwatch Pro", description: "Fitness tracking smartwatch with heart rate monitor", price: 3499, category: "Electronics", stock: 40, rating: 4.4, image: "https://via.placeholder.com/300?text=Smartwatch" },
  { name: "Bluetooth Speaker", description: "Portable bluetooth speaker with deep bass", price: 1899, category: "Electronics", stock: 55, rating: 4.2, image: "https://via.placeholder.com/300?text=Speaker" },
  { name: "Laptop Backpack", description: "Water resistant backpack with laptop compartment", price: 1599, category: "Accessories", stock: 70, rating: 4.6, image: "https://via.placeholder.com/300?text=Backpack" },
];

const seed = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(sampleProducts);
    console.log("Sample products inserted successfully!");
    process.exit();
  } catch (error) {
    console.error("Seeding error:", error.message);
    process.exit(1);
  }
};

seed();
