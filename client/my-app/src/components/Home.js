import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Home.css";

const categoryEmoji = {
  Vegetarian: "🥗",
  "Non-veg": "🍗",
  Desserts: "🍰",
  Drinks: "🥤",
};

const categoryMap = {
  Vegetarian: "Lunch", // Just an approximation for dummy mapping
  "Non-veg": "Dinner",
  Desserts: "Dessert",
  Drinks: "Beverage",
};

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "Chef";

  useEffect(() => {
    fetch("http://localhost:2000/auth/recipe", {
      headers: { Authorization: `${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setRecipes(data);
      })
      .catch((err) => console.error("Error fetching recipes:", err));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // In a real app we might pass state or use query params.
      // Here we can save to local storage to pick it up in recipes, or simply navigate to recipes.
      navigate("/recipes"); 
    }
  };

  const handleCategoryClick = (categoryName) => {
    localStorage.setItem("selectedCategory", categoryMap[categoryName] || "All");
    navigate("/recipes");
  };

  // Helper to get random recipes
  const getRandomRecipes = (count) => {
    const shuffled = [...recipes].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  const trendingRecipes = getRandomRecipes(3);
  const recommendedRecipes = getRandomRecipes(3);
  const dailySuggestion = getRandomRecipes(1)[0];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome back, {userName}! 👋</h1>
          <p>What are you craving today?</p>
          
          <form className="hero-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search for 'Chicken Tikka', 'Pasta'..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit">🔍 Search</button>
          </form>
        </div>
      </section>

      {/* Categories */}
      <section className="home-section">
        <h2>🍽️ Explore Categories</h2>
        <div className="categories-grid">
          {Object.entries(categoryEmoji).map(([name, emoji]) => (
            <div key={name} className="category-card" onClick={() => handleCategoryClick(name)}>
              <span className="category-emoji">{emoji}</span>
              <h3>{name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Suggestion */}
      {dailySuggestion && (
        <section className="home-section daily-suggestion">
          <div className="daily-content">
            <h2>📅 Daily Suggestion</h2>
            <h3>{dailySuggestion.title}</h3>
            <p>{dailySuggestion.description || "A delicious pick just for you!"}</p>
            <Link to={`/recipe/${dailySuggestion._id}`} className="view-btn">
              View Recipe →
            </Link>
          </div>
          {dailySuggestion.imageUrl && (
            <img src={dailySuggestion.imageUrl} alt={dailySuggestion.title} className="daily-img" />
          )}
        </section>
      )}

      {/* Trending Recipes */}
      {trendingRecipes.length > 0 && (
        <section className="home-section">
          <h2>🔥 Trending Right Now</h2>
          <div className="home-recipes-row">
            {trendingRecipes.map((recipe) => (
              <div key={recipe._id} className="home-recipe-card">
                {recipe.imageUrl ? (
                  <img src={recipe.imageUrl} alt={recipe.title} />
                ) : (
                  <div className="img-placeholder">🍽️</div>
                )}
                <div className="home-recipe-info">
                  <h4>{recipe.title}</h4>
                  <span className="home-recipe-author">by {recipe.postedBy || "Anonymous"}</span>
                  <Link to={`/recipe/${recipe._id}`} className="view-btn-sm">
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recommended For You */}
      {recommendedRecipes.length > 0 && (
        <section className="home-section">
          <h2>⭐ Recommended For You</h2>
          <div className="home-recipes-row">
            {recommendedRecipes.map((recipe) => (
              <div key={recipe._id} className="home-recipe-card">
                {recipe.imageUrl ? (
                  <img src={recipe.imageUrl} alt={recipe.title} />
                ) : (
                  <div className="img-placeholder">🍽️</div>
                )}
                <div className="home-recipe-info">
                  <h4>{recipe.title}</h4>
                  <span className="home-recipe-author">by {recipe.postedBy || "Anonymous"}</span>
                  <Link to={`/recipe/${recipe._id}`} className="view-btn-sm">
                    View
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Developer Footer */}
      <footer style={{
        marginTop: "4rem",
        padding: "2.5rem 1rem",
        textAlign: "center",
        borderTop: "2px dashed rgba(192, 133, 82, 0.3)",
        color: "var(--color-brownie)",
        background: "rgba(192, 133, 82, 0.03)",
        borderRadius: "0 0 20px 20px"
      }}>
        <h3 style={{ margin: "0 0 0.5rem 0", fontSize: "1.2rem", color: "var(--color-coffee)" }}>👨‍💻 Developed By</h3>
        <p style={{ margin: "0 0 0.5rem 0", fontWeight: "bold", fontSize: "1.3rem", color: "var(--color-brownie)" }}>Brahmandam Hari Chandana</p>
        <p style={{ margin: "0", fontSize: "1rem", color: "var(--color-coffee)" }}>
          For any queries:{' '}
          <a 
            href="mailto:harichandanabrahmandam05@gmail.com" 
            style={{ color: "var(--color-caramel)", textDecoration: "none", fontWeight: "bold", background: "white", padding: "0.2rem 0.6rem", borderRadius: "8px", border: "1px solid #eaeaea", marginLeft: "5px" }}
          >
            harichandanabrahmandam05@gmail.com
          </a>
        </p>
      </footer>
    </div>
  );
};

export default Home;
