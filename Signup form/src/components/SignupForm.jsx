import { useState } from "react";

export function SignupForm() {
  const [submitSuccessfull, setSubmitSuccessfull] = useState(false);

  const [darkMode, setDarkMode] = useState(true);
  const userObject = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNumber: "",
  };
  const [user, setUser] = useState(userObject);
  const handleInput = (event) => {
    const { name, value } = event.target;
    setUser((user) => ({ ...user, [name]: value }));
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(user);
    setUser(userObject);
    setSubmitSuccessfull((submitSuccessfull) => !submitSuccessfull);
    setTimeout(() => {
      setSubmitSuccessfull(false);
    }, 2000);
  };
  return (
    <>
      <main className={`container ${darkMode ? "dark" : "light"}`}>
        <div className="form-body">
          <div className="header">
            <h1>Sign Up</h1>
            <p>Please fill this form to create an account</p>
          </div>
          <div className="form">
            <form action="" id="signup-form" onSubmit={handleSubmit}>
              <label htmlFor="firstName">First Name</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={user.firstName}
                onChange={handleInput}
                required
              />
              <label htmlFor="lastName">Last Name</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={user.lastName}
                onChange={handleInput}
                required
              />

              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={user.email}
                onChange={handleInput}
                required
              />
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={user.password}
                onChange={handleInput}
                required
              />
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={user.phoneNumber}
                onChange={handleInput}
                required
              />
            </form>
          </div>
          <div className="footer">
            <p>
              By creating an account you agree to our
              <span>Term & Privacy.</span>
            </p>
            <button type="submit" form="signup-form">
              Sign Up
            </button>
          </div>
        </div>
        <div className="toggle-theme">
          <button onClick={() => setDarkMode((prev) => !prev)}>
            <div className="toggle-thumb">{darkMode ? "🌚" : "🌞"}</div>
          </button>
        </div>
        {submitSuccessfull ? (
          <div className="success-message">
            <div class="circle-check">✔️</div>
            <div>successfully submited...!</div>
          </div>
        ) : (
          ""
        )}
      </main>
    </>
  );
}
