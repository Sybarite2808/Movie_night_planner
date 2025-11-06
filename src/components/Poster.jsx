// Poster.jsx
import React from "react";

const sizeClass = {
  small: "poster-small",
  medium: "poster-medium",
  large: "poster-large",
};

function Poster({ src, alt, size = "medium" }) {
  return (
    <img
      src={src}
      alt={alt}
      className={sizeClass[size] || sizeClass.medium}
    />
  );
}

export default Poster;
