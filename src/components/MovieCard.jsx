import React from "react";
import Poster from "./Poster";
import Tag from "./Tag";

function MovieCard({ title, genre, posterUrl, rating }) {
  return (
    <div className="movie-card">
      <Poster src={posterUrl} alt={title} size="large" />
      <h2>{title}</h2>
      <Tag label={genre} color="#2563eb" />
      <div style={{ marginTop: "0.5rem" }}>
        <span>Rating: {rating}/10 </span>
        {rating >= 8 && <Tag label="Recommended" color="#16a34a" />}
      </div>
    </div>
  );
}

export default MovieCard;
