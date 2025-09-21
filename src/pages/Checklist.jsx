import React, { useState } from "react";
import productList from "../data/productList";
import { Link } from "react-router-dom";

function Checklist() {
  const [checkedItems, setCheckedItems] = useState([]);
  const [prices, setPrices] = useState({});

  const toggleItem = (item) => {
    setCheckedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handlePriceChange = (item, value) => {
    setPrices((prev) => ({
      ...prev,
      [item]: parseFloat(value) || 0,
    }));
  };

  const totalCost = Object.values(prices).reduce((sum, val) => sum + val, 0);

  return (
    <div className="container">
      <h2>Baby Checklist</h2>
      {Object.keys(productList).map((category) => (
        <div key={category}>
          <h3>{category}</h3>
          {productList[category].map((item) => (
            <div key={item}>
              <input
                type="checkbox"
                checked={checkedItems.includes(item)}
                onChange={() => toggleItem(item)}
              />
              <label>{item}</label>
              <input
                type="number"
                placeholder="Price"
                onChange={(e) => handlePriceChange(item, e.target.value)}
              />
            </div>
          ))}
        </div>
      ))}

      <p><strong>{checkedItems.length}</strong> items selected</p>
      <p><strong>Total Cost:</strong> ${totalCost.toFixed(2)}</p>

      <Link to="/summary" state={{ checkedItems, prices }}>
        <button>Go to Summary</button>
      </Link>
    </div>
  );
}

export default Checklist;
