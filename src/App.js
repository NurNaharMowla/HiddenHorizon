import React, { useState } from "react";
import "./App.css";

import Navbar from "./components/Navabar";
import Footer from "./components/Footer";
import About from "./components/About";

import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Destination from "./pages/Destination";
import TravelPlanner from "./pages/Planner";
import Login from "./pages/Login";
import MapPage from "./pages/Map";
import { Community, CommunityBanner } from "./pages/Community";

function App() {
  const [page, setPage] = useState("Home");
  const [selected, setSelected] = useState(null);

  // Search and Filter
  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState("All Districts");
  const [type, setType] = useState("All Types");
  const [budget, setBudget] = useState("All");

  // Login and Signup States
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Login options
  const [rememberMe, setRememberMe] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  // Navigation
  const go = (newPage) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Destination Data
  const destinations = [
    {
      name: "Nafakhum Waterfall",
      district: "Bandarban",
      type: "Waterfalls",
      budget: "Medium",
      image: "/Nafakhum-Waterfall.webp",
      description: "Discover the beautiful Nafakhum Waterfall in Bandarban."
    },
    {
      name: "Sitapahar",
      district: "Rangamati",
      type: "Hills",
      budget: "Low",
      image: "/Sitapahar.jpeg",
      description: "Explore the green hills and natural beauty of Sitapahar."
    },
    {
      name: "Kaptai Lake",
      district: "Rangamati",
      type: "Rivers",
      budget: "Medium",
      image: "/kaptai-lake.jpg",
      description: "Enjoy the peaceful beauty of Kaptai Lake."
    },
    {
      name: "Rangamati",
      district: "Rangamati",
      type: "Historical Sites",
      budget: "Low",
      image: "/jhulonto-bridge-rangamati-05.jpg",
      description: "Experience the natural beauty of Rangamati."
    }
  ];

  // Filter Destinations
  const filteredDestinations = destinations.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.district.toLowerCase().includes(search.toLowerCase());

    const matchesDistrict =
      district === "All Districts" || d.district === district;

    const matchesType =
      type === "All Types" || d.type === type;

    const matchesBudget =
      budget === "All" || d.budget === budget;

    return (
      matchesSearch &&
      matchesDistrict &&
      matchesType &&
      matchesBudget
    );
  });

  return (
    <div className="app">

      <Navbar go={go} />

      {page === "Home" && (
        <Home
          go={go}
          search={search}
          setSearch={setSearch}
          destinations={destinations}
          setSelected={setSelected}
        />
      )}

      {page === "Explore" && (
        <Explore
          destinations={filteredDestinations}
          go={go}
          setSelected={setSelected}
          search={search}
          setSearch={setSearch}
          district={district}
          setDistrict={setDistrict}
          type={type}
          setType={setType}
          budget={budget}
          setBudget={setBudget}
        />
      )}

      {page === "Destination" && (
        <Destination
          selected={selected}
          destinations={destinations}
          go={go}
          setSelected={setSelected}
        />
      )}

      {page === "Community" && <Community />}

      {/* FIXED: Pass destinations and setSelected */}
      {page === "Planner" && (
        <TravelPlanner
          destinations={destinations}
          setSelected={setSelected}
        />
      )}

      {page === "Map" && <MapPage />}

      {page === "Login" && (
        <Login
          go={go}
          fullName={fullName}
          setFullName={setFullName}
          username={username}
          setUsername={setUsername}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          showConfirmPassword={showConfirmPassword}
          setShowConfirmPassword={setShowConfirmPassword}
          rememberMe={rememberMe}
          setRememberMe={setRememberMe}
          agreeTerms={agreeTerms}
          setAgreeTerms={setAgreeTerms}
          showForgotPassword={showForgotPassword}
          setShowForgotPassword={setShowForgotPassword}
        />
      )}

      {page === "About" && <About />}

      <Footer go={go} />

    </div>
  );
}

export default App;