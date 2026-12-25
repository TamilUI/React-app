import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    if (username === "admin" && password === "1234") {
      localStorage.setItem("isLoggedIn", "true");  
      setIsLoggedIn(true);
      navigate("/");
    } else {
      setErrorMsg("Username or password wrong, try again...");
    }
  }

  return (
    <div className="login-container login-bg">
      <div className="login-card">
        <h3>React App</h3>

        <form onSubmit={handleLogin}>
          <input
            className="login-input"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            required
          />

          <input
            className="login-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
          />

          <button className="login-btn" type="submit">
            Submit
          </button>
        </form>

        {errorMsg && <p className="login-error">{errorMsg}</p>}
      </div>
    </div>
  );
}

export default Login;
