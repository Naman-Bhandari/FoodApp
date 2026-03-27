import { useState, useEffect } from "react";
import "./Menu.css";

function Menu() {
  const [foods, setFoods] = useState([]);
  const [selectedFood, setSelectedFood] = useState(null);

  useEffect(() => {
    setFoods([
  {
    id: 1,
    name: "Pizza",
    description: "Cheesy delight with fresh toppings",
    price: 250,
    image:
      "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBpenphfGVufDB8fDB8fHww",
    recipe:
      "1. Prepare the dough: In a bowl, mix flour, yeast, salt, sugar, and warm water. Knead into a soft dough and let it rest for 1–2 hours until it rises.\n\n2. Prepare the sauce: In a pan, cook tomato puree with garlic, olive oil, salt, oregano, and a pinch of sugar until slightly thick.\n\n3. Preheat the oven: Set your oven to 220°C (or highest setting) and let it heat properly.\n\n4. Shape the base: Roll the dough into a round pizza base of your desired thickness.\n\n5. Add the sauce: Spread an even layer of prepared pizza sauce over the base.\n\n6. Add cheese and toppings: Sprinkle mozzarella cheese generously, then add toppings like onions, capsicum, olives, mushrooms, or cooked chicken.\n\n7. Bake the pizza: Place the pizza in the oven and bake for 10–15 minutes until the crust is golden and cheese is melted.\n\n8. Finish and serve: Remove from oven, sprinkle oregano/chilli flakes, slice, and serve hot.",
  },
  {
    id: 2,
    name: "Burger",
    description: "Juicy grilled patty with crispy veggies",
    price: 250,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    recipe:
      "1. Prepare the ingredients: Wash and slice lettuce, tomato, and onion. Keep cheese slices, sauces, and buns ready.\n\n2. Shape and season the patty: Form ground meat into a round patty slightly larger than the bun. Season both sides with salt and pepper.\n\n3. Cook the patty: Heat a pan or grill on medium-high, add a little oil, and cook the patty for 3–4 minutes on each side until browned and cooked through.\n\n4. Melt the cheese: Place a cheese slice on the patty during the last minute of cooking and let it melt.\n\n5. Toast the buns: Lightly butter the burger buns and toast them on the pan or grill until golden.\n\n6. Add sauces: Spread mayonnaise, ketchup, or mustard on the bottom and top buns.\n\n7. Assemble the burger: Place lettuce on the bottom bun, then the patty with cheese, followed by tomato and onion slices.\n\n8. Finish and serve: Close the burger with the top bun, press gently, and serve hot.",
  },
  {
    id: 3,
    name: "Pasta",
    description: "Creamy pasta tossed with rich flavors",
    price: 280,
    image: "https://images.unsplash.com/photo-1627042633145-b780d842ba45?ixid=M3wxMzcxOTN8MHwxfHNlYXJjaHwyMHx8cGFzdGF8ZW58MHx8fHwxNjkzODIwMzE4fDA&ixlib=rb-4.0.3&fm=jpg&w=4000&h=6000&fit=max",
    recipe:
      "1. Boil the pasta: Bring water to a boil, add salt, and cook pasta until al dente.\n\n2. Prepare ingredients: Chop garlic, onions, and vegetables like capsicum or mushrooms.\n\n3. Cook the base: Heat oil or butter in a pan, sauté garlic and onions until fragrant.\n\n4. Add sauce: Pour in tomato sauce or cream, add salt, pepper, and herbs like oregano.\n\n5. Combine pasta: Add boiled pasta to the sauce and mix well.\n\n6. Add cheese: Sprinkle cheese and stir until melted and creamy.\n\n7. Simmer: Let it cook for 2–3 minutes so flavors blend well.\n\n8. Serve hot: Garnish with herbs and serve immediately.",
  },
  {
    id: 4,
    name: "Sushi",
    description: "Fresh and flavorful Japanese rice rolls",
    price: 450,
    image: "https://i.pinimg.com/originals/8d/e2/04/8de20421332cbf21a9c66e2bfa3c91ab.jpg",
    recipe:
      "1. Prepare sushi rice: Cook rice and mix with vinegar, sugar, and salt. Let it cool.\n\n2. Prepare fillings: Slice vegetables like cucumber, avocado, and fish if using.\n\n3. Place seaweed sheet: Lay nori on a bamboo mat.\n\n4. Spread rice: Evenly spread a thin layer of rice over the nori.\n\n5. Add fillings: Place vegetables or fish in a line across the center.\n\n6. Roll tightly: Use the mat to roll the sushi firmly.\n\n7. Slice rolls: Cut into equal bite-sized pieces using a sharp knife.\n\n8. Serve: Serve with soy sauce, wasabi, and pickled ginger.",
  },
  {
    id: 5,
    name: "Noodles",
    description: "Stir-fried noodles with veggies and sauces",
    price: 150,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246",
    recipe:
      "1. Boil noodles: Cook noodles in boiling water until soft, then drain and set aside.\n\n2. Prepare vegetables: Chop cabbage, carrots, capsicum, and spring onions.\n\n3. Heat pan: Add oil to a wok and heat on high flame.\n\n4. Stir-fry veggies: Add garlic and vegetables, cook quickly while stirring.\n\n5. Add sauces: Mix in soy sauce, chilli sauce, and a pinch of salt.\n\n6. Add noodles: Toss in boiled noodles and mix everything well.\n\n7. Cook briefly: Stir-fry for 2–3 minutes on high heat.\n\n8. Serve hot: Garnish with spring onions and enjoy.",
  },
]);
  }, []);

  return (
    <div className="page">
      <h2 className="menu-title">Menu</h2>

      {foods.map((f) => (
        <div
          key={f.id}
          className="menu-card"
          onClick={() => setSelectedFood(f)}
        >
          <img src={f.image} alt={f.name} className="menu-img" />

          <div className="menu-info">
            <h3>{f.name}</h3>
            <p>{f.description}</p>
            <span className="price">Average Cost to Cook ₹{f.price}</span>
            <br />
            <p>Click to find the Recipe</p>
          </div>
        </div>
      ))}

      {/* MODAL */}
      {selectedFood && (
        <div className="modal-overlay" onClick={() => setSelectedFood(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedFood.name} Recipe</h2>
            <p style={{ whiteSpace: "pre-line" }}>{selectedFood.recipe}</p>
            <button onClick={() => setSelectedFood(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Menu;
