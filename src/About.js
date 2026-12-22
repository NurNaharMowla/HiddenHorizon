
import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <h1>About HiddenHorizon</h1>
        <p>
          Discover the Unknown. Explore Beyond the Horizon.
        </p>
      </section>

      <section className="about-content">
        <h2>Who We Are</h2>
        <p>
          HiddenHorizon is a travel discovery platform
          designed to help people explore the hidden
          beauty of Bangladesh. We connect travelers
          with unexplored destinations, travel stories
          and useful travel information.
        </p>

        <h2>Our Mission</h2>
        <p>
          Our mission is to promote unexplored tourist
          destinations of Bangladesh and make travel
          planning easier, safer and more accessible.
        </p>

        <h2>What We Offer</h2>
        <div className="about-features">
          <div>Explore Hidden Destinations</div>
          <div>Travel Stories & Community</div>
          <div>Travel Planner</div>
          <div>Interactive Tourist Map</div>
          <div>Search & Filter Destinations</div>
          <div>Reviews & Recommendations</div>
        </div>

        <h2>Our Vision</h2>
        <p>
          We want to make Bangladesh's hidden natural
          beauty visible to everyone and encourage
          responsible tourism.
        </p>

        <h2>Our Team</h2>
        <p>
          Developed by NextGen Developers.
        </p>
      </section>

    </div>
  );
}

export default About;
