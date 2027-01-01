import "./ReactForm.css";

function ReactForm() {
  // Multiple form input


  return (
    <>
      <main className="container">
        <form action="" className="form-container">
          <h2 className="form-header">Multiple Input Form Handling</h2>

          <div className="username-container">
            <label htmlFor="username">Username</label>
            <input id="username" name="username" type="text" placeholder="Username" />
          </div>

          <div className="email-container">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="Email" />
          </div>

          <div className="password-container">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" placeholder="Password" />
          </div>

        <button type="submit" className="submit-button">Submit</button>
        </form>
      </main>
    </>
  );
}

export default ReactForm;
