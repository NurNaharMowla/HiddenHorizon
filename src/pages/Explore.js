import React from "react";

function Explore({
  destinations = [],
  go,
  setSelected,
  search = "",
  setSearch,
  district = "All Districts",
  setDistrict,
  type = "All Types",
  setType,
  budget = "All",
  setBudget
}) {
  const imageMap = {
    "Nafakhum Waterfall": "/Nafakhum-Waterfall.webp",
    "Sitapahar": "/Sitapahar.jpeg",
    "Kaptai Lake": "/kaptai-lake.jpg",
    "Jhulonto Bridge": "/jhulonto-bridge-rangamati-05.jpg"
  };

  return (
    <section className="section">
      <h1>Explore Hidden Destinations</h1>
      <p>Discover beautiful places in Bangladesh.</p>

      <input
        type="text"
        placeholder="Search destinations"
        value={search}
        onChange={(e) => setSearch?.(e.target.value)}
      />

      <select
        value={district}
        onChange={(e) => setDistrict?.(e.target.value)}
      >
        {["All Districts", "Bandarban", "Rangamati", "Sylhet", "Sunamganj"].map(o => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>

      <select
        value={type}
        onChange={(e) => setType?.(e.target.value)}
      >
        {["All Types", "Waterfalls", "Hills", "Rivers", "Historical Sites"].map(o => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>

      <select
        value={budget}
        onChange={(e) => setBudget?.(e.target.value)}
      >
        {["All", "Low", "Medium", "High"].map(o => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>

      <div className="destination-grid">
        {destinations.map((d, index) => {
          const image = imageMap[d.name] || d.image;

          return (
            <div className="destination-card" key={d.name || index}>
              <img
                src={image}
                alt={d.name}
                onError={(e) => {
                  console.error("Image not found:", image);
                  e.currentTarget.alt = "Image not available";
                }}
                style={{
                  width: "100%",
                  height: "250px",
                  objectFit: "cover",
                  display: "block",
                  borderRadius: "10px"
                }}
              />

              <h3>{d.name}</h3>
              <p>{d.district}</p>
              <p>{d.type}</p>
              <p>Budget: {d.budget}</p>

              <button
                onClick={() => {
                  setSelected?.(d);
                  go?.("Destination");
                }}
              >
                View Details
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Explore;
