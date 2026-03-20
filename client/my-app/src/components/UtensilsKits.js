import React from "react";
import "../styles/UtensilsKits.css";

const UtensilsKits = () => {
  const kits = [
    {
      id: 1,
      name: "Cooking Kit",
      icon: "🍳",
      description: "Essential tools for your daily cooking.",
      tools: [
        { name: "Pan", emoji: "🍳" },
        { name: "Knife", emoji: "🔪" },
        { name: "Spatula", emoji: "🥄" },
        { name: "Pressure Cooker", emoji: "🍲" }
      ]
    },
    {
      id: 2,
      name: "Baking Kit",
      icon: "🧁",
      description: "Everything you need to bake sweet treats.",
      tools: [
        { name: "Oven", emoji: "🔥" },
        { name: "Whisk", emoji: "〰️" },
        { name: "Baking Tray", emoji: "🍱" },
        { name: "Measuring Cups", emoji: "🍵" }
      ]
    },
    {
      id: 3,
      name: "Grilling Kit",
      icon: "🥩",
      description: "Perfect tools for an outdoor BBQ.",
      tools: [
        { name: "Grill", emoji: "♨️" },
        { name: "Tongs", emoji: "🥢" },
        { name: "Meat Thermometer", emoji: "🌡️" },
        { name: "Basting Brush", emoji: "🖌️" }
      ]
    },
    {
      id: 4,
      name: "Pasta Kit",
      icon: "🍝",
      description: "Authentic tools for making fresh pasta.",
      tools: [
        { name: "Large Pot", emoji: "🍲" },
        { name: "Colander", emoji: "🥣" },
        { name: "Rolling Pin", emoji: "🥖" },
        { name: "Tongs", emoji: "🥢" }
      ]
    }
  ];

  return (
    <div className="utensils-container">
      <div className="utensils-header">
        <h1>🧰 Utensils Kits</h1>
        <p>Before you start cooking, make sure you have the right tools ready!</p>
      </div>

      <div className="kits-grid">
        {kits.map(kit => (
          <div className="kit-card" key={kit.id}>
            <div className="kit-icon">{kit.icon}</div>
            <h2 className="kit-name">{kit.name}</h2>
            <p className="kit-desc">{kit.description}</p>
            
            <div className="tools-list">
              <h3>Tools required:</h3>
              <ul>
                {kit.tools.map((tool, index) => (
                  <li key={index}>
                    <span className="tool-emoji">{tool.emoji}</span>
                    <span className="tool-name">{tool.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UtensilsKits;
