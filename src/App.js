
import React, { useState } from "react";
const DisplayFullName = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [fullName, setFullName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (firstName && lastName) {
      setFullName(`${firstName} ${lastName}`);
    }
  };
  return (
    <div>
      {/* The form element with an onSubmit handler */}
      <form onSubmit={handleSubmit}>
        <h1>Full Name Display</h1>

        {/* First Name input field */}
        <label htmlFor="firstName">First Name:</label>
        <input
          id="firstName"
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required // HTML5 validation to make the field mandatory
        />
        <br />
        <br />

        {/* Last Name input field */}
        <label htmlFor="lastName">Last Name:</label>
        <input
          id="lastName"
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required // HTML5 validation to make the field mandatory
        />
        <br />
        <br />

        {/* Submit button */}
        <button type="submit">Submit</button>
      </form>

      {/* Display the full name if it exists */}
      {fullName && <p>Full Name: {fullName}</p>}
    </div>
  );
};

export default DisplayFullName;
