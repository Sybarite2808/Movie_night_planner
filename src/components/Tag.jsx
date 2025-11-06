import React from "react";

function Tag({ label, color }) {
  return (
    <span className="tag" style={{ backgroundColor: color }}>
      {label}
    </span>
  );
}

export default Tag;
