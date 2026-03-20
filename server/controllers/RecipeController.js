const Recipe = require("../Schema/RecipeSchema");
const Liked = require("../Schema/LikedRecipeSchema");

const createRecipe = async (req, res) => {
  try {
    const { title, category, ingredients, instructions, imageUrl, description, postedBy, vegNonVeg, difficulty, cookingTime } = req.body;

    const newRecipe = await Recipe.create({
      title,
      category: category || "Lunch",
      description: description || "",
      vegNonVeg: vegNonVeg || "Veg",
      difficulty: difficulty || "Medium",
      cookingTime: cookingTime || 30,
      ingredients,
      instructions,
      imageUrl,
      postedBy: postedBy || "Anonymous",
      userId: req.token ? req.token._id : "",
    });

    res.status(201).json(newRecipe);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getAllRecipes = async (req, res) => {
  try {
    const { search, ingredients, vegNonVeg, difficulty, maxTime } = req.query;
    let query = {};
    
    if (search) {
      query.title = { $regex: search, $options: "i" };
    }
    
    if (ingredients) {
      const ingList = ingredients.split(",").map(i => i.trim());
      query.ingredients = { $all: ingList.map(i => new RegExp(i, "i")) };
    }
    
    if (vegNonVeg && vegNonVeg !== "All") {
      query.vegNonVeg = vegNonVeg;
    }
    
    if (difficulty && difficulty !== "All") {
      query.difficulty = difficulty;
    }
    
    if (maxTime) {
      query.cookingTime = { $lte: Number(maxTime) };
    }

    const allRecipes = await Recipe.find(query).sort({ createdAt: -1 });
    res.status(200).json(allRecipes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ error: "Recipe not found" });
    }
    res.status(200).json(recipe);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const updateRecipe = async (req, res) => {
  try {
    const recipeId = req.params.id;
    const { title, category, ingredients, instructions, imageUrl, description, vegNonVeg, difficulty, cookingTime } = req.body;

    const updatedRecipe = await Recipe.findByIdAndUpdate(
      recipeId,
      { title, category, ingredients, instructions, imageUrl, description, vegNonVeg, difficulty, cookingTime },
      { new: true, runValidators: true }
    );

    if (!updatedRecipe) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    res.status(200).json({ message: "Recipe updated successfully", recipe: updatedRecipe });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const deleteRecipe = async (req, res) => {
  try {
    const recipeId = req.params.id;

    const deletedRecipe = await Recipe.deleteOne({ _id: recipeId });

    if (!deletedRecipe.deletedCount) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    const recipes = await Recipe.find();
    res.status(200).json({ message: "Recipe deleted successfully", recipes });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const LikedList = async (req, res) => {
  try {
    let recipe = await Recipe.findOne({ _id: req.params.id });
    const existingFavorite = await Liked.findOne({ title: recipe.title });

    if (existingFavorite) {
      return res.status(400).json({ error: "Recipe already exists in your favorites" });
    } else {
      const { title, instructions, imageUrl, ingredients, category, description } = recipe;
      const newFavorite = await Liked.create({
        title,
        instructions,
        imageUrl,
        ingredients,
        category,
        description,
      });

      return res.status(201).json({ favoriteRecipe: newFavorite });
    }
  } catch (error) {
    console.error("Error in Liked:", error);
    return res.status(500).json({ error: "An internal server error occurred" });
  }
};

const getAllLikedRecipes = async (req, res) => {
  try {
    const allLikedRecipes = await Liked.find();
    res.status(200).json(allLikedRecipes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const removeFromLikedRecipes = async (req, res) => {
  try {
    const recipeId = req.params.id;
    const deletedLikedRecipe = await Liked.deleteOne({ _id: recipeId });

    if (!deletedLikedRecipe.deletedCount) {
      return res.status(404).json({ error: "Liked recipe not found" });
    }

    res.status(200).json({ message: "Recipe removed from liked recipes" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const likeRecipe = async (req, res) => {
  try {
    const recipeId = req.params.id;
    const userId = req.token._id;
    
    const recipe = await Recipe.findById(recipeId);
    if (!recipe) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    const hasLiked = recipe.likes.includes(userId);
    if (hasLiked) {
      recipe.likes = recipe.likes.filter((id) => id !== userId);
    } else {
      recipe.likes.push(userId);
    }

    await recipe.save();
    return res.status(200).json({ message: hasLiked ? "Unliked" : "Liked", likes: recipe.likes });
  } catch (error) {
    console.error("Error liking recipe:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const searchRecipes = async (req, res) => {
  const searchKey = req.params.key;
  try {
    const recipes = await Recipe.find({
      title: { $regex: new RegExp(searchKey, "i") },
    });

    if (recipes.length === 0) {
      return res.status(404).json({ message: "No recipes found" });
    }

    res.status(200).json(recipes);
  } catch (error) {
    console.error("Error searching recipes:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const uploadRecipePic = async (req, res) => {
  try {
    const { id } = req.params;
    const { imageUrl } = req.body;
    const userId = req.token._id;
    const userName = req.body.userName || "Chef";

    if (!imageUrl) {
      return res.status(400).json({ error: "Image URL is required" });
    }

    const recipe = await Recipe.findById(id);
    if (!recipe) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    recipe.userUploads.push({
      userId,
      userName,
      imageUrl
    });

    await recipe.save();
    
    res.status(200).json(recipe);
  } catch (error) {
    console.error("Error uploading recipe pic:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = {
  getAllRecipes,
  createRecipe,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  getAllLikedRecipes,
  LikedList,
  removeFromLikedRecipes,
  searchRecipes,
  likeRecipe,
  uploadRecipePic,
};
