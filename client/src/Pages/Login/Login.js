import { useState } from "react";
import { Link } from "react-router-dom";
import { useLogin } from "../../Hooks/useLogin";
import Button from "../../Components/common/Button";
import "../Login/LoginStyle.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, error, isLoading } = useLogin();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(email, password);
  };

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Welcome Back</h1>
        <p className="auth-form__subtitle">Log in to track your workouts</p>

        <div className="field">
          <label>Email</label>
          <input
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
        </div>

        <div className="field">
          <label>Password</label>
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
          />
        </div>

        <Button type="submit" variant="danger" className="auth-form__submit">
          {isLoading ? "Logging in..." : "Login"}
        </Button>

        {error && <p className="auth-form__error">{error}</p>}

        <p className="auth-form__switch">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
