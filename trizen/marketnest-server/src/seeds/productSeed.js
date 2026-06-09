import mongoose from "mongoose";
import Product from "../models/product.model.js";
import User from "../models/user.model.js";
import dotenv from "dotenv";

dotenv.config();

const seedProducts = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    // Find or create a default brand user
    let brand = await User.findOne({ role: "brand", email: "brand@marketnest.com" });

    if (!brand) {
      brand = await User.create({
        name: "MarketNest Brand",
        email: "brand@marketnest.com",
        password: "hashed_password_here", // This would be hashed in real scenario
        role: "brand"
      });
      console.log("Created default brand user");
    }

    const sampleProducts = [
      // SHOES
      {
        title: "Premium Running Shoes",
        description: "Comfortable and durable running shoes with advanced cushioning technology",
        price: 4999,
        category: "Shoes",
        images: [
          "https://images.unsplash.com/photo-1528701800489-20cba3a934a5?auto=format&fit=crop&w=800&q=80"
        ],
        status: "published",
        brand: brand._id
      },
      {
        title: "Casual Sneakers",
        description: "Stylish casual sneakers perfect for everyday wear",
        price: 3499,
        category: "Shoes",
        images: [
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
        ],
        status: "published",
        brand: brand._id
      },
      {
        title: "Formal Leather Shoes",
        description: "Premium leather shoes for formal occasions",
        price: 6999,
        category: "Shoes",
        images: [
          "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80"
        ],
        status: "published",
        brand: brand._id
      },
      {
        title: "Sports Basketball Shoes",
        description: "High-performance basketball shoes with ankle support",
        price: 5999,
        category: "Shoes",
        images: [
          "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=800&q=80"
        ],
        status: "published",
        brand: brand._id
      },
      
      // ACCESSORIES
      {
        title: "Leather Wallet",
        description: "Premium leather wallet with multiple card slots",
        price: 1299,
        category: "Accessories",
        images: [
          "https://images.unsplash.com/photo-1534081333815-ae5019106622?auto=format&fit=crop&w=800&q=80"
        ],
        status: "published",
        brand: brand._id
      },
      {
        title: "Classic Wristwatch",
        description: "Elegant wristwatch with analog dial and leather strap",
        price: 2999,
        category: "Accessories",
        images: [
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
        ],
        status: "published",
        brand: brand._id
      },
      {
        title: "Sunglasses UV Protection",
        description: "Stylish sunglasses with 100% UV protection",
        price: 1599,
        category: "Accessories",
        images: [
          "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80"
        ],
        status: "published",
        brand: brand._id
      },
      {
        title: "Canvas Backpack",
        description: "Durable canvas backpack with multiple compartments",
        price: 2499,
        category: "Accessories",
        images: [
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80"
        ],
        status: "published",
        brand: brand._id
      },

      // HOME & LIVING
      {
        title: "Memory Foam Pillow",
        description: "Comfortable memory foam pillow for better sleep",
        price: 1899,
        category: "Home & Living",
        images: [
          "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80"
        ],
        status: "published",
        brand: brand._id
      },
      {
        title: "Cotton Bed Sheet Set",
        description: "Premium cotton bed sheet set with pillowcases",
        price: 2299,
        category: "Home & Living",
        images: [
          "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80"
        ],
        status: "published",
        brand: brand._id
      },
      {
        title: "Stainless Steel Cookware Set",
        description: "Complete cookware set with non-stick coating",
        price: 5999,
        category: "Home & Living",
        images: [
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80"
        ],
        status: "published",
        brand: brand._id
      },
      {
        title: "Table Lamp with USB Port",
        description: "Modern table lamp with built-in USB charging port",
        price: 1599,
        category: "Home & Living",
        images: [
          "https://images.unsplash.com/photo-1516910817561-6e5c7f4f18ef?auto=format&fit=crop&w=800&q=80"
        ],
        status: "published",
        brand: brand._id
      },
      {
        title: "Decorative Throw Blanket",
        description: "Cozy decorative throw blanket for sofa and bed",
        price: 999,
        category: "Home & Living",
        images: [
          "https://images.unsplash.com/photo-1516910817561-6e5c7f4f18ef?auto=format&fit=crop&w=800&q=80"
        ],
        status: "published",
        brand: brand._id
      }
    ];

    // Remove old sample product entries before seeding again
    await Product.deleteMany({ title: { $in: sampleProducts.map((product) => product.title) } });

    // Insert sample products
    const createdProducts = await Product.insertMany(sampleProducts);
    console.log(`✅ Successfully created ${createdProducts.length} sample products`);

    // Show breakdown by category
    const stats = await Product.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } }
    ]);

    console.log("\n📊 Products by Category:");
    stats.forEach(stat => {
      console.log(`   ${stat._id}: ${stat.count} products`);
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding products:", error);
    process.exit(1);
  }
};

seedProducts();
