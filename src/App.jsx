import React, { useState } from "react";
import MovieCard from "./components/MovieCard";
import GuestList from "./components/GuestList";
import Counter from "./components/Counter";
import PlanForm from "./components/PlanForm";
import "./App.css";

const DEFAULT_MOVIE = {
  title: "Inception",
  genre: "Sci-Fi",
  posterUrl: "https://m.media-amazon.com/images/I/51s+Q2U8HjL._AC_SY679_.jpg",
  rating: 8.8,
};

function App() {
  const [plan, setPlan] = useState({
    title: "",
    date: "",
    location: "",
  });

  return (
    <div>
      <h1>🎬 Movie Night Planner</h1>
      <MovieCard {...DEFAULT_MOVIE} />
      <div style={{ display: "flex", gap: "2rem", marginTop: "2rem", justifyContent: "center" }}>
        <GuestList />
        <Counter />
      </div>
      <div style={{ marginTop: "2rem", maxWidth: 400, marginLeft: "auto", marginRight: "auto" }}>
        <PlanForm onPlanChange={setPlan} />
        <div className="section">
          <h3>Live Plan Preview</h3>
          <p><strong>Movie:</strong> {plan.title || "-"}</p>
          <p><strong>Date:</strong> {plan.date || "-"}</p>
          <p><strong>Location:</strong> {plan.location || "-"}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
