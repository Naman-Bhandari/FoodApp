import React, { useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  useEffect(() => {
    console.log("Home Loaded");
  }, []);

  return (
    <div className="page homediv">

      {/* HERO SECTION */}
      <h1 className="Start_Heading">Welcome to FoodLand 🍔</h1>
      <p className="home-subtext">
        Discover delicious recipes, explore menus, and satisfy your cravings!
      </p>

      <Link to="/menu" className="btn btn-primary mt-3">
        Explore Menu 🍽️
      </Link>

      {/* FEATURES */}
      <div className="features">
        <div className="feature-card">
          <h3>🍕 Wide Variety</h3>
          <p>Explore a diverse collection of dishes from around the world.</p>
        </div>

        <div className="feature-card">
          <h3>⚡ Quick Access</h3>
          <p>Find your favorite meals instantly with a clean interface.</p>
        </div>

        <div className="feature-card">
          <h3>👨‍🍳 Easy to Use</h3>
          <p>Simple navigation designed for a smooth user experience.</p>
        </div>
      </div>

      {/* CALL TO ACTION */}
      <div className="home-cta">
        <h2>Hungry already? 😋</h2>
        <Link to="/menu" className="btn btn-outline-light">
          Browse Recipes
        </Link>
      </div>

    </div>
  );
}

export default Home;