
import React, { useState, useEffect } from "react";
import { api } from "../api";

function Destination({
  selected,
  destinations = [],
  go,
  setSelected
}) {
  const [reviews, setReviews] = useState([]);

  const place = selected?.name || "";

  const safeDestinations = Array.isArray(destinations)
    ? destinations
    : [];

  const load = () => {
    if (!place) return;

    api("/reviews/" + encodeURIComponent(place))
      .then(data => setReviews(Array.isArray(data) ? data : []))
      .catch(() => setReviews([]));
  };

  useEffect(() => {
    load();
  }, [place]); // eslint-disable-line

  const fail = e => alert(e.message);

  const save = () => {
    api("/favorites", "POST", { place })
      .then(r => alert(r.saved ? "Saved" : "Removed"))
      .catch(fail);
  };

  const review = () => {
    const rating = Number(window.prompt("Rating (1-5)"));

    if (!rating || rating < 1 || rating > 5) {
      alert("Please enter a rating between 1 and 5.");
      return;
    }

    const text = window.prompt("Review");

    if (text) {
      api("/reviews", "POST", { place, rating, text })
        .then(load)
        .catch(fail);
    }
  };

  const report = () => {
    const text = window.prompt("What is wrong?");

    if (text) {
      api("/reports", "POST", { place, text })
        .then(() => alert("Reported"))
        .catch(fail);
    }
  };

  const avg = reviews.length
    ? (
        reviews.reduce((s, r) => s + r.rating, 0) /
        reviews.length
      ).toFixed(1)
    : "–";

  if (!selected) {
    return <h2>Please select a destination.</h2>;
  }

  return (
    <section className="section detail-page">

      <button
        onClick={() => go("Explore")}
        className="back-btn"
      >
        ← Back to Explore
      </button>

      <div className="detail-layout">

        <div>
          <img
            className="detail-image"
            src={selected.image}
            alt={selected.name}
          />

          <div className="detail-info">
            <h2>{selected.name}</h2>
            <p>📍 {selected.district}, Bangladesh</p>
            <p>⭐ Rating: {avg} / 5</p>
            <p>🕒 Travel Time: {selected.time || selected.travelTime || selected.duration || "2-3 Hours"}</p>
            <p>💰 Budget: {selected.budget}</p>

            <p>
              Discover the natural beauty and unique
              experience of this destination.
            </p>
          </div>
        </div>

        <aside className="detail-side">

          <button onClick={save}>♡ Save / Unsave</button>

          <button onClick={review}>Write Review</button>

          <button onClick={report}>Report Info</button>

          <iframe
            title="map"
            width="100%"
            height="220"
            src={
              "https://maps.google.com/maps?output=embed&q=" +
              encodeURIComponent(
                place + ", " + selected.district + ", Bangladesh"
              )
            }
          />

          {reviews.map(r => (
            <p key={r._id}>
              <b>{r.userName}</b> ⭐{r.rating}: {r.text}
            </p>
          ))}

          <h3>Travel Information</h3>
          <p>Transport Options</p>
          <p>Food & Accommodation</p>
          <p>Nearby Attractions</p>

          <button onClick={() => go("Planner")}>
            Plan Your Trip
          </button>

          <button onClick={() => go("Explore")}>
            View More Destinations
          </button>

        </aside>
      </div>

      <h2>Related Destinations</h2>

      <div className="destination-grid">

        {safeDestinations
          .filter(d => d && d.name !== selected.name)
          .slice(0, 3)
          .map(d => (
            <div
              className="destination-card"
              key={d.name}
              onClick={() => setSelected(d)}
            >
              <img src={d.image} alt={d.name} />
              <h3>{d.name}</h3>
            </div>
          ))}

      </div>
    </section>
  );
}

export default Destination;
