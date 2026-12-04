import "./Login.css";
import assets from "../../assets/assets";
import { useState } from "react";
import { signup } from "../../config/firebase";

const Login = () => {
  const [currentState, setCurrentState] = useState("Sign Up");

  return (
    <div className="login">
      <img src={assets.logo_big} alt="" className="logo" />

      <form action="" className="login-form">
        <h2>{currentState}</h2>

        {currentState === "Sign Up" ? (
          <input
            type="text"
            placeholder="username"
            className="form-input"
            required
          />
        ) : null}
        <input
          type="email"
          placeholder="Email Address"
          className="form-input"
          required
        />
        <input
          type="password"
          placeholder="password"
          className="form-input"
          required
        />

        <button type="submit">
          {currentState === "Sign Up" ? "Create account" : "Login now"}
        </button>

        <div className="login-term">
          <input type="checkbox" name="" id="" />
          <p>Agree to the terms of use & privacy policy.</p>
        </div>
        <div className="login-forget">
          {currentState === "Sign Up" ? (
            <p className="login-toggle">
              Already have an account
              <span onClick={() => setCurrentState("Login")}>Login here</span>
            </p>
          ) : (
            <p className="login-toggle">
              Create an account
              <span onClick={() => setCurrentState("Sign Up")}>click here</span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default Login;
