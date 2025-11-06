import React, { useState } from "react";
import Section from "./Section";

function PlanForm({ onPlanChange }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");

  function handleChange(field, value) {
    if (field === "title") setTitle(value);
    if (field === "date") setDate(value);
    if (field === "location") setLocation(value);
    onPlanChange({
      title: field === "title" ? value : title,
      date: field === "date" ? value : date,
      location: field === "location" ? value : location,
    });
  }

  return (
    <form>
      <Section title="Movie Title">
        <div className="form-field">
          <input
            type="text"
            maxLength={30}
            value={title}
            onChange={(e) => handleChange("title", e.target.value)}
            placeholder="Enter movie title"
          />
          <span className="char-count">{title.length}/30</span>
        </div>
      </Section>
      <Section title="Date">
        <div className="form-field">
          <input
            type="date"
            value={date}
            onChange={(e) => handleChange("date", e.target.value)}
          />
        </div>
      </Section>
      <Section title="Location">
        <div className="form-field">
          <input
            type="text"
            value={location}
            onChange={(e) => handleChange("location", e.target.value)}
            placeholder="Enter location"
          />
        </div>
      </Section>
    </form>
  );
}

export default PlanForm;
