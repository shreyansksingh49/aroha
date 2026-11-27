
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBox() {
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("all");

  const navigate = useNavigate();

  function handleSearch() {
    const params = new URLSearchParams();

    if (location.trim()) {
      params.set("location", location.trim());
    }

    if (budget !== "all") {
      params.set("budget", budget);
    }

    navigate(`/pgs?${params.toString()}`);
  }

  return (
    <div className="search-box">

      <div className="search-field">
        <span>📍</span>

        <div>
          <small>LOCATION</small>

          <input
            type="text"
            placeholder="Where do you want to stay?"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                handleSearch();
              }
            }}
          />
        </div>
      </div>

      <div className="search-field">
        <span>💰</span>

        <div>
          <small>MONTHLY BUDGET</small>

          <select
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            aria-label="Select monthly budget"
          >
            <option value="all">Any budget</option>
            <option value="5000">Under ₹5,000</option>
            <option value="6000">Under ₹6,000</option>
            <option value="7000">Under ₹7,000</option>
            <option value="8000">Under ₹8,000</option>
            <option value="10000">Under ₹10,000</option>
          </select>
        </div>
      </div>

      <button
        className="search-btn"
        onClick={handleSearch}
      >
        Search PGs →
      </button>

    </div>
  );
}

export default SearchBox;
