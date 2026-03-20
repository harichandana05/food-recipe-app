import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "../styles/Profile.css";

const Profile = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "Chef";
  const userEmail = localStorage.getItem("userEmail") || "No email available";
  const userId = localStorage.getItem("userId") || "";
  
  // Basic states
  const [activeTab, setActiveTab] = useState("uploaded"); // 'uploaded', 'saved', 'settings'
  const [uploadedRecipes, setUploadedRecipes] = useState([]);
  const [savedRecipes, setSavedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Settings State
  const [settingsName, setSettingsName] = useState(userName);

  useEffect(() => {
    fetchProfileData();
    // eslint-disable-next-line
  }, [userId]);

  const fetchProfileData = async () => {
    setLoading(true);
    try {
      const headers = { Authorization: `${localStorage.getItem("token")}` };

      // 1. Fetch All Recipes, filter by what this user uploaded
      // (Using the name matching or userId matching if back-end supports it)
      const recipesRes = await fetch("http://localhost:2000/auth/recipe", { headers });
      const allRecipes = await recipesRes.json();
      
      const userUploads = allRecipes.filter(
        // Fallback to name match for old recipes without userId
        (r) => r.userId === userId || r.postedBy === userName 
      );
      setUploadedRecipes(userUploads);

      // 2. Fetch Saved/Liked Recipes
      const savedRes = await fetch("http://localhost:2000/auth/likedRecipes", { headers });
      const allSaved = await savedRes.json();
      setSavedRecipes(allSaved);

    } catch (error) {
      console.error("Error fetching profile data:", error);
      toast.error("Could not load profile data.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    // Usually this would call a PUT /users/:id endpoint
    // For now we simulate success and update localStorage
    localStorage.setItem("userName", settingsName);
    toast.success("Profile settings updated!");
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out?")) {
      localStorage.clear();
      navigate("/login");
    }
  };

  return (
    <div className="profile-container">
      {/* Profile Header (Cover image + Avatar) */}
      <div className="profile-header">
        <div className="profile-cover"></div>
        <div className="profile-info-block">
          <div className="profile-avatar">
            <img 
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${userName}&backgroundColor=ff6b35`} 
              alt="Profile Pic" 
            />
          </div>
          <div className="profile-basic-info">
            <h2>{userName}</h2>
            <p>📧 {userEmail}</p>
          </div>
          <button className="logout-btn-profile" onClick={handleLogout}>🚪 Logout</button>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="profile-tabs">
        <button 
          className={activeTab === "uploaded" ? "tab btn-active" : "tab"} 
          onClick={() => setActiveTab("uploaded")}
        >
          🍳 Uploaded ({uploadedRecipes.length})
        </button>
        <button 
          className={activeTab === "saved" ? "tab btn-active" : "tab"} 
          onClick={() => setActiveTab("saved")}
        >
          ❤️ Saved ({savedRecipes.length})
        </button>
        <button 
          className={activeTab === "settings" ? "tab btn-active" : "tab"} 
          onClick={() => setActiveTab("settings")}
        >
          ⚙️ Settings
        </button>
      </div>

      {/* Main Content Area Based on Tab */}
      <div className="profile-content">
        {loading ? (
          <div className="profile-loading">
            <div className="spinner"></div>
            <p>Loading your data...</p>
          </div>
        ) : (
          <>
            {/* -- UPLOADED TAB -- */}
            {activeTab === "uploaded" && (
              <div className="tab-pane">
                {uploadedRecipes.length > 0 ? (
                  <div className="profile-grid">
                    {uploadedRecipes.map((recipe) => (
                      <div key={recipe._id} className="profile-card">
                        <img 
                          src={recipe.imageUrl || "https://via.placeholder.com/300x200?text=No+Image"} 
                          alt={recipe.title} 
                          onError={(e) => (e.target.style.display = "none")}
                        />
                        <div className="profile-card-body">
                          <h4>{recipe.title}</h4>
                          <div className="profile-card-actions">
                            <Link to={`/recipe/${recipe._id}`} className="view-btn-sm">View</Link>
                            <Link to={`/editRecipe/${recipe._id}`} className="edit-btn-sm">Edit</Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <h3>No uploaded recipes yet.</h3>
                    <p>Share your favorite cooking secrets with the world!</p>
                    <Link to="/addRecipe" className="add-recipe-btn">+ Add a Recipe</Link>
                  </div>
                )}
              </div>
            )}

            {/* -- SAVED TAB -- */}
            {activeTab === "saved" && (
              <div className="tab-pane">
                {savedRecipes.length > 0 ? (
                  <div className="profile-grid">
                    {savedRecipes.map((recipe) => (
                      <div key={recipe._id} className="profile-card">
                        <img 
                          src={recipe.imageUrl || "https://via.placeholder.com/300x200?text=No+Image"} 
                          alt={recipe.title} 
                          onError={(e) => (e.target.style.display = "none")}
                        />
                        <div className="profile-card-body">
                          <h4>{recipe.title}</h4>
                          <div className="profile-card-actions">
                            <Link to="/favouriteRecipes" className="view-btn-sm">Manage Favourites</Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <h3>No saved recipes yet.</h3>
                    <p>When you like a recipe, it will appear here!</p>
                    <Link to="/" className="add-recipe-btn">Explore Recipes</Link>
                  </div>
                )}
              </div>
            )}

            {/* -- SETTINGS TAB -- */}
            {activeTab === "settings" && (
              <div className="tab-pane settings-pane">
                <h3>Account Settings</h3>
                <form className="settings-form" onSubmit={handleSaveSettings}>
                  <div className="form-group">
                    <label>Username</label>
                    <input 
                      type="text" 
                      value={settingsName} 
                      onChange={(e) => setSettingsName(e.target.value)} 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" value={userEmail} disabled className="disabled-input" />
                    <small>Email cannot be changed right now.</small>
                  </div>
                  <button type="submit" className="save-settings-btn">Save Changes</button>
                </form>
              </div>
            )}
          </>
        )}
      </div>

      <ToastContainer />
    </div>
  );
};

export default Profile;
