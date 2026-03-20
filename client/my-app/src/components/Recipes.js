import React, { useEffect, useState } from "react";
import "../styles/RecipeStyle.css";
import "../styles/Searchbar.css";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const categoryEmoji = {
  Breakfast: "🌅",
  Lunch: "☀️",
  Dinner: "🌙",
  Dessert: "🍰",
  Snack: "🍿",
  Beverage: "🥤",
  Appetizer: "🥗",
};

const Recipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState("all");
  const currentUserId = localStorage.getItem("userId");
  
  // Advanced filters state
  const [searchTerm, setSearchTerm] = useState("");
  const [ingredientsTerm, setIngredientsTerm] = useState("");
  const [vegNonVeg, setVegNonVeg] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [maxTime, setMaxTime] = useState("");

  const categories = ["All", "Breakfast", "Lunch", "Dinner", "Dessert", "Snack", "Beverage", "Appetizer"];

  useEffect(() => {
    // Add a simple debounce for typing searches
    const delayDebounceFn = setTimeout(() => {
      getRecipes();
    }, 500);
    return () => clearTimeout(delayDebounceFn);
    // eslint-disable-next-line
  }, [searchTerm, ingredientsTerm, vegNonVeg, difficulty, maxTime]);

  const getRecipes = () => {
    let queryParams = [];
    if (searchTerm) queryParams.push(`search=${encodeURIComponent(searchTerm)}`);
    if (ingredientsTerm) queryParams.push(`ingredients=${encodeURIComponent(ingredientsTerm)}`);
    if (vegNonVeg !== "All") queryParams.push(`vegNonVeg=${vegNonVeg}`);
    if (difficulty !== "All") queryParams.push(`difficulty=${difficulty}`);
    if (maxTime) queryParams.push(`maxTime=${maxTime}`);
    
    const queryString = queryParams.length ? `?${queryParams.join("&")}` : "";

    fetch(`http://localhost:2000/auth/recipe${queryString}`, {
      method: "GET",
      headers: {
        Authorization: `${localStorage.getItem("token")}`,
      },
    })
      .then((response) => {
        if (!response.ok) throw new Error("Failed to fetch recipe data");
        return response.json();
      })
      .then((data) => {
        setRecipes(data);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const handleDeleteRecipe = async (recipeId) => {
    try {
      if (window.confirm("Are you sure you want to delete this recipe?")) {
        const response = await fetch(`http://localhost:2000/auth/recipe/${recipeId}`, {
          method: "DELETE",
        });

        if (response.ok) {
          toast.success("Recipe deleted successfully");
          setRecipes(recipes.filter((r) => r._id !== recipeId));
        } else {
          toast.error("Failed to delete recipe.");
          getRecipes();
        }
      }
    } catch (error) {
      toast.error("An error occurred while deleting the recipe.");
    }
  };

  const handleAddToFavorites = async (recipeId) => {
    try {
      const response = await fetch(`http://localhost:2000/auth/likedRecipes/${recipeId}`, {
        method: "POST",
      });

      if (response.ok) {
        toast.success("Recipe added to favourites! ❤️");
        setTimeout(() => {
          window.location.href = "/favouriteRecipes";
        }, 2000);
      } else {
        const data = await response.json();
        if (data.error === "Recipe already exists in your favorites") {
          toast.warn("Already in your favourites!");
        } else {
          toast.error(data.error);
        }
      }
    } catch (error) {
      console.error("An error occurred while adding to favorites:", error);
    }
  };

  const handleLike = async (recipeId) => {
    try {
      const response = await fetch(`http://localhost:2000/auth/recipe/${recipeId}/like`, {
        method: "POST",
        headers: {
          Authorization: `${localStorage.getItem("token")}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        // Update local state to reflect likes
        setRecipes((prev) =>
          prev.map((r) =>
            r._id === recipeId ? { ...r, likes: data.likes } : r
          )
        );
      }
    } catch (error) {
      console.error("Error toggling like:", error);
    }
  };

  const handleShare = (recipeId) => {
    const link = `${window.location.origin}/recipe/${recipeId}`;
    navigator.clipboard.writeText(link).then(() => {
      toast.success("Link copied to clipboard! 📋");
    });
  };

  // SearchRecipes is removed because we merged everything into getRecipes with query params

  const filteredRecipes =
    (selectedCategory === "All"
      ? recipes
      : recipes.filter((r) => r.category === selectedCategory))
    .filter(r => viewMode === "all" || r.userId === currentUserId);

  return (
    <div className="Recipes">
      {/* View Mode Toggle */}
      <div className="view-mode-toggle" style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          onClick={() => setViewMode("all")}
          style={{ padding: '0.8rem 2rem', borderRadius: '30px', fontWeight: 600, border: 'none', cursor: 'pointer', background: viewMode === "all" ? 'var(--color-caramel)' : 'white', color: viewMode === "all" ? 'white' : 'var(--color-brownie)', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}
        >
          🌍 Explore Recipes
        </button>
        <button 
          onClick={() => setViewMode("mine")}
          style={{ padding: '0.8rem 2rem', borderRadius: '30px', fontWeight: 600, border: 'none', cursor: 'pointer', background: viewMode === "mine" ? 'var(--color-caramel)' : 'white', color: viewMode === "mine" ? 'white' : 'var(--color-brownie)', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}
        >
          👤 My Recipes
        </button>
      </div>

      {/* Advanced Search & Filters */}
      <div className="advanced-filters-container" style={{ background: '#fff', padding: '1.5rem', borderRadius: '16px', marginBottom: '2rem', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
        <h3 style={{ marginTop: 0, marginBottom: '1rem', color: 'var(--color-brownie)' }}>🔎 Find your perfect recipe</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <input
            type="text"
            className="search-input"
            placeholder="Search by recipe name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '0.8rem', borderRadius: '10px', border: '1.5px solid #eaeaea', width: '100%' }}
          />
          <input
            type="text"
            className="search-input"
            placeholder="Ingredients (e.g. egg, rice)"
            value={ingredientsTerm}
            onChange={(e) => setIngredientsTerm(e.target.value)}
            style={{ padding: '0.8rem', borderRadius: '10px', border: '1.5px solid #eaeaea', width: '100%' }}
          />
          <select value={vegNonVeg} onChange={(e) => setVegNonVeg(e.target.value)} style={{ padding: '0.8rem', borderRadius: '10px', border: '1.5px solid #eaeaea', width: '100%' }}>
            <option value="All">All Types (Veg / Non-veg)</option>
            <option value="Veg">🥦 Veg</option>
            <option value="Non-veg">🍗 Non-veg</option>
          </select>
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} style={{ padding: '0.8rem', borderRadius: '10px', border: '1.5px solid #eaeaea', width: '100%' }}>
            <option value="All">All Difficulties</option>
            <option value="Easy">⭐ Easy</option>
            <option value="Medium">⭐⭐ Medium</option>
            <option value="Hard">⭐⭐⭐ Hard</option>
          </select>
          <input
            type="number"
            placeholder="Max time (mins)"
            value={maxTime}
            onChange={(e) => setMaxTime(e.target.value)}
            style={{ padding: '0.8rem', borderRadius: '10px', border: '1.5px solid #eaeaea', width: '100%' }}
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="category-filter">
        <h3>Filter by Category:</h3>
        <div className="category-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? "active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {categoryEmoji[category] || ""} {category}
            </button>
          ))}
        </div>
        <Link
          to="/addRecipe"
          className="add-recipe-btn"
          onClick={() => localStorage.setItem("selectedCategory", selectedCategory)}
        >
          + Add Recipe
        </Link>
      </div>

      {/* Recipe Cards */}
      {filteredRecipes.length > 0 ? (
        <div className="recipes-grid">
          {filteredRecipes.map((recipe) => (
            <div key={recipe._id} className="Recipe">
              <div className="recipe-header">
                <span className="category-badge">
                  {categoryEmoji[recipe.category] || "🍽️"} {recipe.category}
                </span>
                <h2>{recipe.title}</h2>
                {recipe.description && (
                  <p className="recipe-description">{recipe.description}</p>
                )}
              </div>

              {recipe.imageUrl && (
                <img
                  src={recipe.imageUrl}
                  alt={recipe.title}
                  className="recipe-image"
                  onError={(e) => (e.target.style.display = "none")}
                />
              )}

              <div className="recipe-posted-by">
                👤 Posted by <strong>{recipe.postedBy || "Anonymous"}</strong>
              </div>

              <h3>🧂 Ingredients:</h3>
              <ul className="ingredients-preview">
                {recipe.ingredients.slice(0, 4).map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
                {recipe.ingredients.length > 4 && (
                  <li className="more-ingredients">+{recipe.ingredients.length - 4} more...</li>
                )}
              </ul>

              <div className="instructions-container">
                <h3>📋 Instructions:</h3>
                <div className="instructions-preview">
                  {recipe.instructions.split("\n").slice(0, 3).map((step, index) =>
                    step.trim() ? <p key={index}>{step}</p> : null
                  )}
                  {recipe.instructions.split("\n").filter(s => s.trim()).length > 3 && (
                    <span className="read-more-hint">...see full recipe</span>
                  )}
                </div>
              </div>

              <div className="recipe-actions">
                <button
                  className="like-btn"
                  onClick={() => handleLike(recipe._id)}
                  style={{
                    padding: '0.6rem', border: 'none', borderRadius: '8px',
                    background: recipe.likes && recipe.likes.includes(localStorage.getItem('userId')) ? 'var(--color-caramel)' : 'rgba(192, 133, 82, 0.1)',
                    color: recipe.likes && recipe.likes.includes(localStorage.getItem('userId')) ? 'white' : 'var(--color-brownie)',
                    cursor: 'pointer', fontWeight: 600, flex: 1
                  }}
                >
                  👍 {recipe.likes ? recipe.likes.length : 0} Likes
                </button>
                <button
                  className="share-btn"
                  onClick={() => handleShare(recipe._id)}
                  style={{
                    padding: '0.6rem', border: '1px solid #ddd', borderRadius: '8px',
                    background: 'white', color: 'var(--color-brownie)',
                    cursor: 'pointer', fontWeight: 600, flex: 1
                  }}
                >
                  🔗 Share
                </button>
              </div>

              {/* Action Buttons */}
              <div className="recipe-actions" style={{ marginTop: '0.8rem' }}>
                <Link to={`/recipe/${recipe._id}`} className="view-btn">
                  👁️ View
                </Link>
                <button
                  className="add-to-favorites-button"
                  onClick={() => handleAddToFavorites(recipe._id)}
                >
                  ❤️ Fav
                </button>
                {recipe.userId === currentUserId && (
                  <>
                    <Link to={`/editRecipe/${recipe._id}`} className="edit-recipe-btn">
                      ✏️ Edit
                    </Link>
                    <button
                      className="delete-button"
                      onClick={() => handleDeleteRecipe(recipe._id)}
                    >
                      🗑️ Del
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-recipes">
          <h2>No Recipes Found</h2>
          <p>Be the first to add a recipe!</p>
          <Link to="/addRecipe" className="add-recipe-btn">
            + Add Recipe
          </Link>
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default Recipes;
