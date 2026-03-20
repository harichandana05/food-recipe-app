import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/EditRecipe.css";

const EditRecipe = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [recipe, setRecipe] = useState({
    title: "",
    category: "Lunch",
    description: "",
    vegNonVeg: "Veg",
    difficulty: "Medium",
    cookingTime: 30,
    ingredients: [""],
    instructions: "",
    imageUrl: "",
  });

  useEffect(() => {
    fetchRecipe();
    // eslint-disable-next-line
  }, [id]);

  const fetchRecipe = async () => {
    try {
      const response = await fetch(`http://localhost:2000/auth/recipe/${id}`, {
        headers: { Authorization: `${localStorage.getItem("token")}` },
      });
      if (!response.ok) {
        toast.error("Recipe not found");
        return;
      }
      const data = await response.json();
      setRecipe({
        title: data.title || "",
        category: data.category || "Lunch",
        description: data.description || "",
        vegNonVeg: data.vegNonVeg || "Veg",
        difficulty: data.difficulty || "Medium",
        cookingTime: data.cookingTime || 30,
        ingredients: data.ingredients?.length > 0 ? data.ingredients : [""],
        instructions: data.instructions || "",
        imageUrl: data.imageUrl || "",
      });
      setLoading(false);
    } catch (error) {
      toast.error("Error loading recipe");
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setRecipe({ ...recipe, [name]: value });
  };

  const handleIngredientChange = (index, value) => {
    const updated = [...recipe.ingredients];
    updated[index] = value;
    setRecipe({ ...recipe, ingredients: updated });
  };

  const handleAddIngredient = () => {
    const last = recipe.ingredients[recipe.ingredients.length - 1];
    if (last !== "") {
      setRecipe({ ...recipe, ingredients: [...recipe.ingredients, ""] });
    }
  };

  const handleRemoveIngredient = (index) => {
    if (recipe.ingredients.length === 1) return;
    const updated = recipe.ingredients.filter((_, i) => i !== index);
    setRecipe({ ...recipe, ingredients: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nonEmptyIngredients = recipe.ingredients.filter(
      (i) => i.trim() !== ""
    );

    if (nonEmptyIngredients.length === 0) {
      toast.warn("Please add at least one ingredient.");
      return;
    }

    try {
      const response = await fetch(`http://localhost:2000/auth/recipe/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ ...recipe, ingredients: nonEmptyIngredients }),
      });

      if (response.ok) {
        toast.success("Recipe updated successfully!");
        setTimeout(() => navigate("/recipes"), 2000);
      } else {
        toast.error("Failed to update recipe.");
      }
    } catch (error) {
      toast.error("An error occurred while updating.");
    }
  };

  if (loading) {
    return (
      <div className="edit-recipe-loading">
        <div className="spinner"></div>
        <p>Loading recipe...</p>
      </div>
    );
  }

  return (
    <div className="edit-recipe">
      <div className="edit-recipe-header">
        <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        <h2>✏️ Edit Recipe</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={recipe.title}
            onChange={handleInputChange}
            placeholder="Recipe title"
            required
          />
        </div>

        <div className="form-group">
          <label>Short Description</label>
          <input
            type="text"
            name="description"
            value={recipe.description}
            onChange={handleInputChange}
            placeholder="Brief description of this recipe"
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select name="category" value={recipe.category} onChange={handleInputChange}>
            <option value="Breakfast">🌅 Breakfast</option>
            <option value="Lunch">☀️ Lunch</option>
            <option value="Dinner">🌙 Dinner</option>
            <option value="Dessert">🍰 Dessert</option>
            <option value="Snack">🍿 Snack</option>
            <option value="Beverage">🥤 Beverage</option>
            <option value="Appetizer">🥗 Appetizer</option>
          </select>
        </div>

        <div className="form-group">
          <label>Type</label>
          <select name="vegNonVeg" value={recipe.vegNonVeg} onChange={handleInputChange}>
            <option value="Veg">🥦 Veg</option>
            <option value="Non-veg">🍗 Non-veg</option>
          </select>
        </div>

        <div className="form-group">
          <label>Difficulty</label>
          <select name="difficulty" value={recipe.difficulty} onChange={handleInputChange}>
            <option value="Easy">⭐ Easy</option>
            <option value="Medium">⭐⭐ Medium</option>
            <option value="Hard">⭐⭐⭐ Hard</option>
          </select>
        </div>

        <div className="form-group">
          <label>Cooking Time (minutes)</label>
          <input
            type="number"
            name="cookingTime"
            min="1"
            value={recipe.cookingTime}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <label>Ingredients</label>
          {recipe.ingredients.map((ingredient, index) => (
            <div key={index} className="ingredient-row">
              <input
                type="text"
                value={ingredient}
                onChange={(e) => handleIngredientChange(index, e.target.value)}
                placeholder={`Ingredient ${index + 1}`}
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

        <div className="form-group">
          <label>Instructions</label>
          <textarea
            name="instructions"
            value={recipe.instructions}
            onChange={handleInputChange}
            placeholder="Step 1: ..."
            rows={7}
            required
          />
        </div>

        <div className="form-group">
          <label>Image URL</label>
          <input
            type="text"
            name="imageUrl"
            value={recipe.imageUrl}
            onChange={handleInputChange}
            placeholder="https://example.com/image.jpg"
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

        <div className="edit-actions">
          <button type="button" className="cancel-btn" onClick={() => navigate("/recipes")}>
            Cancel
          </button>
          <button type="submit" className="save-btn">
            💾 Save Changes
          </button>
        </div>
      </form>
      <ToastContainer />
    </div>
  );
};

export default EditRecipe;
