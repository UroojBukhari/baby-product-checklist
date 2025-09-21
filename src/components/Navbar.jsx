import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h2>👶 Baby Checklist</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/checklist">Checklist</Link>
        <Link to="/summary">Summary</Link>
      </div>
    </div>
  );
}

export default Navbar;
