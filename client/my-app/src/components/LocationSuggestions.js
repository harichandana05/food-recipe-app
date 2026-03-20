import React, { useState } from "react";
import "../styles/LocationSuggestions.css";

const cityData = {
  Hyderabad: {
    foods: [
      { name: "Hyderabadi Biryani", emoji: "🥘", desc: "World-famous spiced rice with tender meat." },
      { name: "Haleem", emoji: "🥣", desc: "Rich stew of meat, lentils, and pounded wheat." },
      { name: "Irani Chai", emoji: "☕", desc: "Creamy, slow-brewed Persian-style tea." },
      { name: "Qubani ka Meetha", emoji: "🥮", desc: "Traditional apricot dessert." }
    ],
    places: [
      { name: "Paradise", rating: "4.5", type: "Biryani & Mughlai" },
      { name: "Shah Ghouse", rating: "4.4", type: "Authentic Haleem & Biryani" },
      { name: "Cafe Bahar", rating: "4.6", type: "Historic Irani Cafe" },
      { name: "Bawarchi", rating: "4.3", type: "Famous late-night Biryani" }
    ]
  },
  Bangalore: {
    foods: [
      { name: "Filter Coffee", emoji: "☕", desc: "Strong, frothy South Indian coffee." },
      { name: "Bisi Bele Bath", emoji: "🍛", desc: "Spicy, lentil and rice-based dish." },
      { name: "Masala Dosa", emoji: "🥞", desc: "Crispy crepe filled with potato mash." },
      { name: "Neer Dosa", emoji: "🌮", desc: "Thin, soft rice crepe from Mangalore." }
    ],
    places: [
      { name: "Vidyarthi Bhavan", rating: "4.7", type: "Legendary Masala Dosa" },
      { name: "CTR", rating: "4.6", type: "Crispy Benne Masala Dosa" },
      { name: "Rameshwaram Cafe", rating: "4.5", type: "Premium South Indian Quick Service" },
      { name: "Meghana Foods", rating: "4.4", type: "Spicy Andhra style Biryani" }
    ]
  },
  Chennai: {
    foods: [
      { name: "Idli Sambar", emoji: "🍛", desc: "Steamed rice cakes with lentil stew." },
      { name: "Pongal", emoji: "🍚", desc: "Traditional rice and lentil porridge." },
      { name: "Chettinad Chicken", emoji: "🍗", desc: "Fiery, aromatic chicken curry." },
      { name: "Filter Kapi", emoji: "☕", desc: "Iconic South Indian coffee." }
    ],
    places: [
      { name: "Murugan Idli Shop", rating: "4.5", type: "Authentic Tamil Breakfast" },
      { name: "Saravana Bhavan", rating: "4.4", type: "Global Vegetarian Chain" },
      { name: "Anjappar", rating: "4.3", type: "Spicy Chettinad Cuisine" },
      { name: "Sangeetha Veg", rating: "4.4", type: "Premium Vegetarian Dining" }
    ]
  },
  Vijayawada: {
    foods: [
      { name: "Bobbatlu", emoji: "🫓", desc: "Sweet stuffed flatbread." },
      { name: "Gongura Pachadi", emoji: "🌿", desc: "Tangy and spicy sorrel leaf chutney." },
      { name: "Avakaya", emoji: "🥭", desc: "Spicy mango pickle." },
      { name: "Spicy Biryani", emoji: "🥘", desc: "Locally spiced Andhra Biryani." }
    ],
    places: [
      { name: "Babai Hotel", rating: "4.6", type: "Historic Breakfast Spot" },
      { name: "Sweet Magic", rating: "4.4", type: "Sweets and Thali" },
      { name: "Cross Roads Restaurant", rating: "4.3", type: "Multi-cuisine Family Dining" },
      { name: "RR Durbar", rating: "4.5", type: "Authentic Andhra Biryani" }
    ]
  },
  Guntur: {
    foods: [
      { name: "Mirchi Bajji", emoji: "🌶️", desc: "Deep-fried stuffed chili fritters." },
      { name: "Gongura Mamsam", emoji: "🍲", desc: "Mutton cooked with tangy sorrel leaves." },
      { name: "Natukodi Pulusu", emoji: "🐔", desc: "Spill-your-tears spicy country chicken." },
      { name: "Jalebi", emoji: "🥨", desc: "Crispy, syrup-soaked sweet." }
    ],
    places: [
      { name: "Subhani Hotel", rating: "4.5", type: "Famous Guntur Biryani" },
      { name: "Viceroy Restaurant", rating: "4.3", type: "Classic Indian Cuisine" },
      { name: "Vantillu", rating: "4.4", type: "Traditional Andhra Meals" },
      { name: "Sankar Vilas", rating: "4.6", type: "Iconic Breakfast & Coffee" }
    ]
  }
};

const LocationSuggestions = () => {
  const [selectedCity, setSelectedCity] = useState("Hyderabad");
  const cities = Object.keys(cityData);

  return (
    <div className="location-container">
      <div className="location-header">
        <h1>🌍 Location-Based Suggestions</h1>
        <p>Discover the best local foods and iconic restaurants in your favorite cities!</p>
      </div>

      <div className="city-selector">
        {cities.map((city) => (
          <button
            key={city}
            className={`city-btn ${selectedCity === city ? "active" : ""}`}
            onClick={() => setSelectedCity(city)}
          >
            📍 {city}
          </button>
        ))}
      </div>

      <div className="city-content">
        <h2 className="city-title">Exploring {selectedCity}</h2>
        
        <div className="suggestions-grid">
          {/* Popular Foods Section */}
          <div className="suggestion-section foods-section">
            <h3>🍽️ Must-Try Local Foods</h3>
            <div className="items-list">
              {cityData[selectedCity].foods.map((food, index) => (
                <div key={index} className="food-card">
                  <span className="food-emoji">{food.emoji}</span>
                  <div className="food-info">
                    <h4>{food.name}</h4>
                    <p>{food.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Restaurants Section */}
          <div className="suggestion-section places-section">
            <h3>🏪 Top Rated Restaurants</h3>
            <div className="items-list">
              {cityData[selectedCity].places.map((place, index) => (
                <div key={index} className="place-card">
                  <div className="place-header">
                    <h4>{place.name}</h4>
                    <span className="place-rating">⭐ {place.rating}</span>
                  </div>
                  <p className="place-type">{place.type}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationSuggestions;
