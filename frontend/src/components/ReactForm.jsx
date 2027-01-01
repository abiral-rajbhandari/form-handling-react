import { useState } from "react";
import "./ReactForm.css";

function ReactForm() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    checkbox: false,
  });

  // Get the value that the user typed. Then, update the state variable
  const handleChange = (e) => {
    // ** Key Concepts: **
    // htmlFor connects label and input using input id
    // id attribute in input: Identifies a specific element.
    // The name attribute in input: Identifies the input field when submitted form data.
    // For eg: user types Abiral in the Username. The browser submits data in a format conceptually like: username: Abiral
    // [name] dynamically updates the object key with the variable "name" and value with the variable "value"
    // {username: "", email: "", password: "", username: "Abiral"}
    // JavaScript objects cannot have two separate properties with the same key. When duplicate keys occur, the later value wins.

    const { name, value, type, checked } = e.target; // extract the values of name and value properties from the object "target"
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
    // setFormData({ ...formData, [name]: value });
  };

  return (
    <>
      <main className="container">
        <form className="form-container">
          <h2 className="form-header">Multiple Input Form Handling</h2>

          <div className="username-container">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              type="text"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
            />
          </div>

          <div className="email-container">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="password-container">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="checkbox-container">
            <input
              id="checkbox"
              name="checkbox"
              type="checkbox"
              checked={formData.checkbox}
              onChange={handleChange}
            />
            <label htmlFor="checkbox">
              I agree to the terms and conditions
            </label>
          </div>

          <button type="submit" className="submit-button">
            Submit
          </button>
        </form>
      </main>
    </>
  );
}

export default ReactForm;
