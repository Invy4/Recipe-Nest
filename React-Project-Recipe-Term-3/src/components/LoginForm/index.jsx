import { useState } from "react";
import { Navigate, useNavigate } from "react-router";
import Cookies from "js-cookie";
import { GiCookingPot } from "react-icons/gi";
import "./index.css";

const usersList = [
  { username: "Group5", password: "group5@3", name: "Group5" },
  { username: "rahul", password: "rahul@2021", name: "Rahul" },
  { username: "henry", password: "henry_the_developer", name: "Henry" },
  { username: "praneetha", password: "praneetha@2021", name: "Praneetha" },
];

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showSubmitError, setShowSubmitError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const onChangeUsername = (event) => {
    setUsername(event.target.value);
  };

  const onChangePassword = (event) => {
    setPassword(event.target.value);
  };

  const onSubmitSuccess = (matchedUser) => {
    Cookies.set("recipe_jwt_token", `recipe-token-${matchedUser.username}`, {
      expires: 7,
    });
    Cookies.set("recipe_user", matchedUser.name, { expires: 7 });
    navigate("/", { replace: true });
  };

  const onSubmitFailure = () => {
    setShowSubmitError(true);
    setErrorMsg("Enter a valid username and password");
  };

  const onSubmitForm = (event) => {
    event.preventDefault();
    const matchedUser = usersList.find(
      (eachUser) =>
        eachUser.username === username && eachUser.password === password,
    );

    if (matchedUser !== undefined) {
      onSubmitSuccess(matchedUser);
    } else {
      onSubmitFailure();
    }
  };

  const jwtToken = Cookies.get("recipe_jwt_token");
  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="login-page">
      <div className="login-visual">
        <img
          src="https://images.unsplash.com/photo-1506368249639-73a05d6f6488?auto=format&fit=crop&w=1100&q=80"
          alt="fresh ingredients"
          className="login-image"
        />
      </div>
      <form className="login-card" onSubmit={onSubmitForm}>
        <div className="brand-row">
          <GiCookingPot className="brand-icon" />
          <h1 className="brand-title">Recipe Nest</h1>
        </div>
        <p className="login-subtitle">Sign in to explore and save recipes.</p>
        <label className="input-label" htmlFor="username">
          Username
        </label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={onChangeUsername}
          className="login-input"
          placeholder="Enter User Name"
        />
        <label className="input-label" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={onChangePassword}
          className="login-input"
          placeholder="Enter Password"
        />
        <button type="submit" className="login-button">
          Login
        </button>
        {showSubmitError && <p className="error-message">*{errorMsg}</p>}
        <p className="demo-text">Demo: Group5 / group5@3</p>
      </form>
    </div>
  );
};

export default LoginForm;
