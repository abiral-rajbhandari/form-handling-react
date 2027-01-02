import { useState } from "react";
import "./ReactForm.css";
// import axios from "axios";

function ReactForm() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    checkbox: false,
  });
  const [errors, setErrors] = useState({});

  // ** onChange Event: When user types something ** //
  // Get the value that the user typed. Then, update the state variable
  const handleChange = (e) => {
    // ** Key Concepts: ** //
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

  // ** onSubmit Event: When user submits the formData ** //
  const handleSubmit = async (e) => {
    e.preventDefault();

    // ** Input Validation: Frontend ** //
    let errorMessage = {}; // Save error messages in an object for the each input elements and store the object in a state variable

    // Validate/ Check username
    if (!formData.username.trim()) {
      errorMessage.username = "Please enter a username"; // add key-value to errorMessage object
    }

    // Validate/ Check email
    if (!formData.email.trim()) {
      errorMessage.email = "Please enter an email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errorMessage.email = "Please enter a valid email";
    }

    // Validate/ Check password
    if (!formData.password.trim()) {
      errorMessage.password = "Please enter a password";
    } else if (formData.password.length < 6) {
      errorMessage.password = "Password length should be at least 6 characters";
    }

    // Validate Checkbox
    if (!formData.checkbox) {
      errorMessage.checkbox = "You must agree to the terms and condition";
    }

    // Update the errors state variable with the error message
    setErrors(errorMessage);

    // Returns an array containing all the keys (property names) inside the object "errorMessage"
    if (Object.keys(errorMessage).length === 0) {
      return;
    }

    // ** API POST Request: Send data to the backend ** //
    // try {
    //   const response = await axios.post("API_URL", formData);

    //   alert(response.data.message);

    //   // Clear the form after submition
    //   setFormData({
    //     username: "",
    //     email: "",
    //     password: "",
    //     checkbox: false,
    //   });
    // } catch (error) {
    //   setErrors(error.response.data.message);
    // }
  };

  return (
    <>
      <main className="container">
        <form onSubmit={handleSubmit} className="form-container">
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
            {errors && (
              <p style={{ color: "red", fontSize: "14px" }}>
                {errors.username}
              </p>
            )}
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
            {errors && (
              <p style={{ color: "red", fontSize: "14px" }}>{errors.email}</p>
            )}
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
            {errors && (
              <p style={{ color: "red", fontSize: "14px" }}>
                {errors.password}
              </p>
            )}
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
          {errors && (
            <p style={{ color: "red", fontSize: "14px" }}>{errors.checkbox}</p>
          )}
          <button type="submit" className="submit-button">
            Submit
          </button>
        </form>
      </main>
    </>
  );
}

export default ReactForm;
