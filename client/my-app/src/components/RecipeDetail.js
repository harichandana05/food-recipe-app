import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/RecipeDetail.css";
import CookingTimer from "./CookingTimer";
import SoftMusicPlayer from "./SoftMusicPlayer";

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  const [targetLang, setTargetLang] = useState("en");
  const [translatedIngredients, setTranslatedIngredients] = useState([]);
  const [translatedInstructions, setTranslatedInstructions] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);

  // User upload state
  const [uploadUrl, setUploadUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  const currentUserId = localStorage.getItem("userId");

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
        setLoading(false);
        return;
      }
      const data = await response.json();
      setRecipe(data);
      setTranslatedIngredients(data.ingredients || []);
      setTranslatedInstructions(data.instructions || "");
      setLoading(false);
    } catch (error) {
      toast.error("Error loading recipe");
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!recipe) return;

    if (targetLang === "en") {
      setTranslatedIngredients(recipe.ingredients);
      setTranslatedInstructions(recipe.instructions);
      return;
    }

    const translateContent = async () => {
      setIsTranslating(true);
      toast.info(`Translating to ${targetLang === 'hi' ? 'Hindi' : 'Telugu'}...`, { autoClose: 2000 });
      try {
        // Translate Instructions
        const instRes = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(recipe.instructions)}`);
        const instData = await instRes.json();
        const translatedInst = instData[0].map(item => item[0]).join("");
        setTranslatedInstructions(translatedInst);

        // Translate Ingredients gracefully
        const translatedIng = await Promise.all(
          recipe.ingredients.map(async (ing) => {
            const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(ing)}`);
            const data = await res.json();
            return data[0].map(item => item[0]).join("");
          })
        );
        setTranslatedIngredients(translatedIng);
      } catch (error) {
        console.error("Translation error", error);
        toast.error("Failed to translate the recipe.");
        setTranslatedIngredients(recipe.ingredients);
        setTranslatedInstructions(recipe.instructions);
      } finally {
        setIsTranslating(false);
      }
    };

    translateContent();
  }, [targetLang]); // removed recipe from dependency to avoid infinite loops since fetchRecipe isn't fully stable in old dependency arrays, only targetLang triggers manually here

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this recipe?")) return;
    try {
      const response = await fetch(`http://localhost:2000/auth/recipe/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        toast.success("Recipe deleted successfully!");
        setTimeout(() => navigate("/recipes"), 2000);
      } else {
        toast.error("Failed to delete recipe.");
      }
    } catch (error) {
      toast.error("Error deleting recipe.");
    }
  };

  const handleAddToFavorites = async () => {
    try {
      const response = await fetch(`http://localhost:2000/auth/likedRecipes/${id}`, {
        method: "POST",
      });
      if (response.ok) {
        toast.success("Added to favourites! ❤️");
        setTimeout(() => navigate("/favouriteRecipes"), 2000);
      } else {
        const data = await response.json();
        toast.warn(data.error || "Already in favourites!");
      }
    } catch (error) {
      toast.error("Error adding to favourites.");
    }
  };

  const handleLike = async () => {
    try {
      const response = await fetch(`http://localhost:2000/auth/recipe/${id}/like`, {
        method: "POST",
        headers: { Authorization: `${localStorage.getItem("token")}` },
      });
      if (response.ok) {
        const data = await response.json();
        setRecipe({ ...recipe, likes: data.likes });
      }
    } catch (error) {
      toast.error("Error toggling like.");
    }
  };

  const handleShare = () => {
    const link = `${window.location.origin}/recipe/${id}`;
    navigator.clipboard.writeText(link).then(() => {
      toast.success("Link copied to clipboard! 📋");
    });
  };

  const handleUploadPic = async () => {
    if (!uploadUrl.trim()) {
      toast.warn("Please paste an image URL first! 📸");
      return;
    }
    try {
      setIsUploading(true);
      const res = await fetch(`http://localhost:2000/auth/recipe/${id}/uploadPic`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          imageUrl: uploadUrl,
          userName: localStorage.getItem("userName") || "Chef"
        })
      });
      if (res.ok) {
        const updatedRecipe = await res.json();
        setRecipe(updatedRecipe);
        setUploadUrl("");
        toast.success("Picture uploaded successfully! 🎉");
      } else {
        toast.error("Failed to upload picture.");
      }
    } catch (err) {
      toast.error("Error connecting to server.");
    } finally {
      setIsUploading(false);
    }
  };

  const categoryEmoji = {
    Breakfast: "🌅",
    Lunch: "☀️",
    Dinner: "🌙",
    Dessert: "🍰",
    Snack: "🍿",
    Beverage: "🥤",
    Appetizer: "🥗",
  };

  if (loading) {
    return (
      <div className="detail-loading">
        <div className="spinner"></div>
        <p>Loading recipe...</p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="detail-not-found">
        <h2>Recipe not found</h2>
        <Link to="/recipes">← Back to Recipes</Link>
      </div>
    );
  }

  return (
    <div className="recipe-detail">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back to Recipes
      </button>

      <div className="detail-card">
        {recipe.imageUrl && (
          <div className="detail-image-container">
            <img
              src={recipe.imageUrl}
              alt={recipe.title}
              className="detail-image"
              onError={(e) => (e.target.style.display = "none")}
            />
          </div>
        )}

        <div className="detail-content">
          <div className="detail-header">
            <div>
              <span className="detail-category-badge">
                {categoryEmoji[recipe.category] || "🍽️"} {recipe.category}
              </span>
              <h1 className="detail-title">{recipe.title}</h1>
              {recipe.description && (
                <p className="detail-description">{recipe.description}</p>
              )}
            </div>
          </div>

          <div className="detail-meta">
            <span>
              👤 Posted by <strong>{recipe.postedBy || "Anonymous"}</strong>
              {recipe.userId && recipe.userId !== currentUserId && (
                <Link to={`/chat?user=${recipe.userId}`} className="message-author-badge" style={{ marginLeft: "10px", background: "var(--color-caramel)", color: "white", padding: "4px 10px", borderRadius: "12px", textDecoration: "none", fontSize: "0.85rem", fontWeight: "bold" }}>
                  💬 Message Author
                </Link>
              )}
            </span>
            <span>📅 {new Date(recipe.createdAt).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</span>
            {recipe.cookingTime && <span>⏱️ {recipe.cookingTime} mins</span>}
            {recipe.difficulty && <span>⭐ {recipe.difficulty}</span>}
            {recipe.vegNonVeg && <span>{recipe.vegNonVeg === "Veg" ? "🥦 Veg" : "🍗 Non-veg"}</span>}
          </div>

          {recipe.cookingTime && (
            <CookingTimer initialMinutes={recipe.cookingTime} />
          )}

          <div className="language-selector" style={{ display: "flex", alignItems: "center", gap: "10px", margin: "1.5rem 0", background: "white", padding: "10px 15px", borderRadius: "10px", border: "1px solid #eaeaea", width: "max-content" }}>
            <span style={{ fontWeight: 600, color: "var(--color-brownie)" }}>🌐 Language:</span>
            <select 
              value={targetLang} 
              onChange={(e) => setTargetLang(e.target.value)}
              style={{ padding: "0.5rem", borderRadius: "8px", border: "1px solid #ccc", outline: "none", cursor: "pointer", color: "var(--color-coffee)" }}
            >
              <option value="en">English (Default)</option>
              <option value="hi">Hindi (हिंदी)</option>
              <option value="te">Telugu (తెలుగు)</option>
            </select>
          </div>

          <div className="detail-section">
            <h3>🧂 Ingredients</h3>
            <ul className="detail-ingredients" style={{ opacity: isTranslating ? 0.5 : 1 }}>
              {translatedIngredients.map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>
          </div>

          <div className="detail-section">
            <h3>📋 Instructions</h3>
            <SoftMusicPlayer />
            <div className="detail-instructions" style={{ opacity: isTranslating ? 0.5 : 1 }}>
              {translatedInstructions.split("\n").map((step, i) =>
                step.trim() ? <p key={i}>{step}</p> : null
              )}
            </div>
          </div>

          {/* I Made This Section */}
          <div className="detail-section user-uploads-section" style={{ background: "rgba(192, 133, 82, 0.03)", padding: "1.5rem", borderRadius: "16px", marginTop: "2rem", border: "1px solid rgba(192, 133, 82, 0.1)" }}>
            <h3 style={{ margin: "0 0 1rem 0", color: "var(--color-brownie)", display: "flex", alignItems: "center", gap: "10px" }}>
              📸 See how others made it
            </h3>

            {recipe.userUploads && recipe.userUploads.length > 0 ? (
              <div className="uploads-gallery" style={{ display: "flex", gap: "1rem", overflowX: "auto", paddingBottom: "1rem" }}>
                {recipe.userUploads.map((upload, idx) => (
                  <div key={idx} style={{ minWidth: "150px", flexShrink: 0, background: "white", padding: "10px", borderRadius: "12px", boxShadow: "0 4px 10px rgba(0,0,0,0.05)" }}>
                    <img src={upload.imageUrl} alt={`Made by ${upload.userName}`} style={{ width: "100%", height: "120px", objectFit: "cover", borderRadius: "8px", marginBottom: "0.5rem" }} onError={(e) => (e.target.style.display = "none")} />
                    <span style={{ display: "block", fontSize: "0.85rem", color: "var(--color-coffee)", fontWeight: "600", textAlign: "center" }}>by {upload.userName}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: "var(--color-coffee)", fontStyle: "italic", marginBottom: "1rem" }}>No one has uploaded a picture yet. Be the first!</p>
            )}

            <div className="upload-input-area" style={{ display: "flex", gap: "10px", marginTop: "1rem" }}>
              <input 
                type="text" 
                placeholder="Paste your image URL here..." 
                value={uploadUrl}
                onChange={(e) => setUploadUrl(e.target.value)}
                style={{ flex: 1, padding: "0.8rem", borderRadius: "10px", border: "1px solid #eaeaea", outline: "none" }}
              />
              <button 
                onClick={handleUploadPic} 
                disabled={isUploading}
                style={{ background: "var(--color-caramel)", color: "white", padding: "0 1.5rem", borderRadius: "10px", border: "none", fontWeight: "600", cursor: isUploading ? "not-allowed" : "pointer" }}
              >
                {isUploading ? "Uploading..." : "Upload Pic ✨"}
              </button>
            </div>
          </div>

          <div className="detail-actions" style={{ marginTop: "2rem" }}>
            <button className="fav-btn" onClick={handleLike} style={{ background: recipe.likes && recipe.likes.includes(localStorage.getItem("userId")) ? "var(--color-caramel)" : "rgba(137, 87, 55, 0.1)", color: recipe.likes && recipe.likes.includes(localStorage.getItem("userId")) ? "white" : "var(--color-brownie)" }}>
              👍 {recipe.likes ? recipe.likes.length : 0} Likes
            </button>
            <button className="fav-btn" onClick={handleShare} style={{ background: "white", border: "1px solid #ddd", color: "var(--color-brownie)" }}>
              🔗 Share
            </button>
            <button className="fav-btn" onClick={handleAddToFavorites}>
              ❤️ Favourite
            </button>
            {recipe.userId === currentUserId && (
              <>
                <Link to={`/editRecipe/${recipe._id}`} className="edit-btn">
                  ✏️ Edit
                </Link>
                <button className="delete-btn" onClick={handleDelete}>
                  🗑️ Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default RecipeDetail;
