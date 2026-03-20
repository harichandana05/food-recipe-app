import "./App.css";
import Login from "./components/Login";
import { Routes, Route, BrowserRouter as Router, Navigate } from "react-router-dom";
import Register from "./components/Register";
import Navbar from "./components/Navbar";
import PrivateComponent from "./components/PrivateComponent";
import Recipes from "./components/Recipes";
import AddRecipe from "./components/AddRecipe";
import LikedProducts from "./components/likedProducts";
import ForgotPassword from "./components/ForgotPassword";
import EditRecipe from "./components/EditRecipe";
import RecipeDetail from "./components/RecipeDetail";
import Home from "./components/Home";
import Profile from "./components/Profile";
import Welcome from "./components/Welcome";
import UtensilsKits from "./components/UtensilsKits";
import LocationSuggestions from "./components/LocationSuggestions";
import Chat from "./components/Chat";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* Public routes */}
        <Route path="/" element={localStorage.getItem("token") ? <Navigate to="/home" /> : <Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/forgotPassword" element={<ForgotPassword />} />

        {/* Protected routes */}
        <Route element={<PrivateComponent />}>
          <Route path="/home" element={<Home />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/kits" element={<UtensilsKits />} />
          <Route path="/locations" element={<LocationSuggestions />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/addRecipe" element={<AddRecipe />} />
          <Route path="/editRecipe/:id" element={<EditRecipe />} />
          <Route path="/favouriteRecipes" element={<LikedProducts />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
