import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <h1>Welcome to Baby Product Checklist</h1>
      <p>Track your newborn essentials, budget, and progress.</p>
      <Link to="/checklist">
        <button>Start Checklist</button>
      </Link>
    </div>
  );
}

export default Home;
