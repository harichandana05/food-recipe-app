const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ["Breakfast", "Lunch", "Dinner", "Dessert", "Snack", "Beverage", "Appetizer"],
    default: "Lunch"
  },
  description: {
    type: String,
    default: "",
  },
  vegNonVeg: {
    type: String,
    enum: ["Veg", "Non-veg"],
    default: "Veg"
  },
  cookingTime: {
    type: Number,
    default: 30
  },
  difficulty: {
    type: String,
    enum: ["Easy", "Medium", "Hard"],
    default: "Medium"
  },
  ingredients: [String],
  instructions: {
    type: String,
    required: true,
  },
  imageUrl: String,
  postedBy: {
    type: String,
    default: "Anonymous",
  },
  userId: {
    type: String,
    default: "",
  },
  likes: {
    type: [String],
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  userUploads: {
    type: [
      {
        userId: String,
        userName: String,
        imageUrl: String,
        createdAt: { type: Date, default: Date.now }
      }
    ],
    default: []
  }
});

const Recipe = mongoose.model("Recipe", recipeSchema);

module.exports = Recipe;
