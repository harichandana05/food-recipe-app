const express = require("express");
const router = express.Router();
const verifyToken = require("../Middleware/middleware");

const {
  getAllRecipes,
  createRecipe,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  LikedList,
  getAllLikedRecipes,
  removeFromLikedRecipes,
  searchRecipes,
  likeRecipe,
  uploadRecipePic,
} = require("../controllers/RecipeController");

router.post("/recipe", verifyToken, createRecipe);
router.get("/recipe", verifyToken, getAllRecipes);
router.get("/recipe/:id", verifyToken, getRecipeById);
router.put("/recipe/:id", verifyToken, updateRecipe);
router.delete("/recipe/:id", deleteRecipe);
router.get("/likedRecipes", getAllLikedRecipes);
router.post("/likedRecipes/:id", LikedList);
router.delete("/removeLiked/:id", removeFromLikedRecipes);
router.post("/recipe/:id/like", verifyToken, likeRecipe);
router.post("/recipe/:id/uploadPic", verifyToken, uploadRecipePic);
router.get("/searchRecipes/:key", searchRecipes);

module.exports = router;
