import React from "react";

function App() {
  const person = {
    name: "Sumithra ",
    city: "Tirupur",
    country: "India",
    profession: "Student"
  };

  return (
    <div style={{ padding: "20px" }}>
      <p>Name: {person.name}</p>
      <p>City: {person.city}</p>
      <p>Country: {person.country}</p>
      <p>Profession: {person.profession}</p>
    </div>
  );
}

export default App;
