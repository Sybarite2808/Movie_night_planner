// GuestList.jsx
import React, { useState } from "react";

const GUESTS = ["Alice", "Bob", "Charlie", "Dana", "Eve"];

function GuestList() {
  const [guests, setGuests] = useState([]);

  function addRandomGuest() {
    const available = GUESTS.filter((g) => !guests.includes(g));
    if (available.length === 0) return;
    const random = available[Math.floor(Math.random() * available.length)];
    setGuests([...guests, random]);
  }

  function clearList() {
    setGuests([]);
  }

  return (
    <div className="guest-list">
      <h3>Guest List</h3>
      <button onClick={addRandomGuest} disabled={guests.length === GUESTS.length}>
        Add Random Guest
      </button>
      <button onClick={clearList} style={{ marginLeft: "0.5rem" }}>
        Clear List
      </button>
      <ul>
        {guests.map((guest) => (
          <li key={guest}>{guest}</li>
        ))}
      </ul>
    </div>
  );
}

export default GuestList;
