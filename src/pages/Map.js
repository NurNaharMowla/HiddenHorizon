
import React, { useState } from "react";
import "./Map.css";

function MapPage() {
  const places = [
    { name: "Nafakhum Waterfall", district: "Bandarban" },
    { name: "Sitapahar", district: "Rangamati" },
    { name: "Kaptai Lake", district: "Rangamati" },
    { name: "Jaflong", district: "Sylhet" },
    { name: "Tanguar Haor", district: "Sunamganj" }
  ];

  const [selected, setSelected] = useState(places[0]);

  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    selected.name + ", Bangladesh"
  )}&output=embed`;

  return (
    <div className="map-page">

      <section className="map-header">
        <h1>Explore Tourist Map</h1>
        <p>Discover the hidden beauty of Bangladesh.</p>
      </section>

      <div className="map-container">

        <div className="map-sidebar">
          <h2>Hidden Destinations</h2>

          {places.map((place) => (
            <button
              key={place.name}
              className={
                selected.name === place.name ? "active-place" : ""
              }
              onClick={() => setSelected(place)}
            >
              📍 {place.name}
              <small>{place.district}</small>
            </button>
          ))}
        </div>

        <div className="map-view">
          <h2>{selected.name}</h2>

          <iframe
            title="Bangladesh Tourist Map"
            src={mapUrl}
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
          />

          <p>Location: {selected.district}, Bangladesh</p>
        </div>

      </div>
    </div>
  );
}

export default MapPage;
