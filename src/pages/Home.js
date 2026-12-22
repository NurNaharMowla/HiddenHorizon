
import React from "react";

function Home({
  go,
  search = "",
  setSearch,
  destinations = [],
  setSelected,
  CommunityBanner
}) {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="bangla">
            বাংলাদেশের অজানা সৌন্দর্য আবিষ্কার করুন
          </p>

          <h1>Discover the Unknown.</h1>
          <h2>Explore Beyond the Horizon.</h2>

          <p>
            Find hidden gems, share your journey and become
            part of a community that loves Bangladesh.
          </p>

          <div className="search-box">
            <input
              placeholder="Search hidden destinations..."
              value={search}
              onChange={(e) =>
                setSearch && setSearch(e.target.value)
              }
            />

            <button onClick={() => go && go("Explore")}>
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="quick-links">
        {["Hidden Destinations", "Travel Stories", "Travel Planner", "Tourist Map"].map((item, i) => (
          <button
            key={item}
            onClick={() =>
              go && go(["Explore", "Community", "Planner", "Map"][i])
            }
          >
            {item}
          </button>
        ))}
      </section>

      {/* Featured Destinations */}
      <section className="section">
        <div className="section-heading">
          <h2>Featured Destinations</h2>
          <p>বাংলাদেশের অজানা সৌন্দর্য আবিষ্কার করুন</p>
        </div>

        <div className="destination-grid">
          {destinations.slice(0, 4).map((d) => (
            <div
              className="destination-card"
              key={d.name}
              onClick={() => {
                if (setSelected) setSelected(d);
                if (go) go("Destination");
              }}
            >
              <img
                src={d.image}
                alt={d.name}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  borderRadius: "10px"
                }}
              />

              <h3>{d.name}</h3>
              <p>{d.district}, Bangladesh</p>
            </div>
          ))}
        </div>
      </section>

      {CommunityBanner && <CommunityBanner go={go} />}
    </>
  );
}

export default Home;
