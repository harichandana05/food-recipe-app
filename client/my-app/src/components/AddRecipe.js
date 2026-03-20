import React, { useState } from "react";
import "../styles/Addrecipe.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddRecipe = () => {
  const defaultCategory = localStorage.getItem("selectedCategory") || "Lunch";

  const [recipe, setRecipe] = useState({
    title: "",
    category: defaultCategory,
    description: "",
    vegNonVeg: "Veg",
    difficulty: "Medium",
    cookingTime: 30,
    ingredients: [""],
    instructions: "",
    imageUrl: "",
  });

  React.useEffect(() => {
    localStorage.removeItem("selectedCategory");
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setRecipe({ ...recipe, [name]: value });
  };

  const handleAddIngredient = () => {
    const lastIngredient = recipe.ingredients[recipe.ingredients.length - 1];
    if (lastIngredient !== "") {
      setRecipe({ ...recipe, ingredients: [...recipe.ingredients, ""] });
    }
  };

  const handleRemoveIngredient = (index) => {
    if (recipe.ingredients.length === 1) return;
    const updated = recipe.ingredients.filter((_, i) => i !== index);
    setRecipe({ ...recipe, ingredients: updated });
  };

  const handleIngredientChange = (index, value) => {
    const updatedIngredients = [...recipe.ingredients];
    updatedIngredients[index] = value;
    setRecipe({ ...recipe, ingredients: updatedIngredients });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nonEmptyIngredients = recipe.ingredients.filter(
      (ingredient) => ingredient.trim() !== ""
    );

    if (nonEmptyIngredients.length === 0) {
      toast.warn("Please provide at least one non-empty ingredient.");
      return;
    }

    try {
      const response = await fetch("http://localhost:2000/auth/recipe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          ...recipe,
          ingredients: nonEmptyIngredients,
          postedBy: localStorage.getItem("userName") || "Anonymous",
        }),
      });

      if (response.ok) {
        toast.success("Recipe added successfully!");
        setTimeout(() => {
          window.location.href = "/recipes";
        }, 2000);
      } else {
        toast.error("Failed to add recipe.");
      }
    } catch (error) {
      toast.error("An error occurred while adding the recipe.");
    }
  };

  return (
    <div className="add-recipe">
      <h2>Add New Recipe</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <input
            type="text"
            name="title"
            placeholder="e.g. Creamy Garlic Pasta"
            value={recipe.title}
            onChange={handleInputChange}
            required
          />
        </div>

        <div>
          <label>Short Description (optional):</label>
          <input
            type="text"
            name="description"
            placeholder="e.g. A quick 20-min weeknight dinner"
            value={recipe.description}
            onChange={handleInputChange}
          />
        </div>

        <div>
          <label>Category:</label>
          <select name="category" value={recipe.category} onChange={handleInputChange}>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
            <option value="Dessert">Dessert</option>
            <option value="Snack">Snack</option>
            <option value="Beverage">Beverage</option>
            <option value="Appetizer">Appetizer</option>
          </select>
        </div>

        <div>
          <label>Type:</label>
          <select name="vegNonVeg" value={recipe.vegNonVeg} onChange={handleInputChange}>
            <option value="Veg">Veg</option>
            <option value="Non-veg">Non-veg</option>
          </select>
        </div>

        <div>
          <label>Difficulty:</label>
          <select name="difficulty" value={recipe.difficulty} onChange={handleInputChange}>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        <div>
          <label>Cooking Time (mins):</label>
          <input
            type="number"
            name="cookingTime"
            min="1"
            value={recipe.cookingTime}
            onChange={handleInputChange}
          />
        </div>

        <div>
          <label>Ingredients:</label>
          {recipe.ingredients.map((ingredient, index) => (
            <div key={index} className="ingredient-row">
              <input
                type="text"
                placeholder={`Ingredient ${index + 1}`}
                value={ingredient}
                onChange={(e) => handleIngredientChange(index, e.target.value)}
              />
              <button
                type="button"
                className="remove-ingredient-btn"
                onClick={() => handleRemoveIngredient(index)}
              >
                ✕
              </button>
            </div>
          ))}
          <button type="button" className="add-ingredient-btn" onClick={handleAddIngredient}>
            + Add Ingredient
          </button>
        </div>

        <div>
          <label>Instructions:</label>
          <textarea
            name="instructions"
            placeholder="Step 1: ...&#10;Step 2: ...&#10;Step 3: ..."
            value={recipe.instructions}
            onChange={handleInputChange}
            required
            rows={6}
          />
        </div>

        <div>
          <label>Image URL (optional):</label>
          <input
            type="text"
            name="imageUrl"
            placeholder="https://example.com/image.jpg"
            value={recipe.imageUrl}
            onChange={handleInputChange}
          />
          {recipe.imageUrl && (
            <img
              src={recipe.imageUrl}
              alt="Preview"
              className="image-preview"
              onError={(e) => (e.target.style.display = "none")}
            />
          )}
        </div>

        <div>
          <button type="submit">🍽️ Add Recipe</button>
        </div>
      </form>
      <ToastContainer />
    </div>
  );
};

export default AddRecipe;
