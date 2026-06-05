import { useState } from "react";
import { Link } from "react-router-dom";
import { useSignup } from "../../Hooks/useSignup";
import Button from "../../Components/common/Button";
import "../Login/LoginStyle.css";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signup, error, isLoading } = useSignup();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await signup(email, password);
  };

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Join WorkBuddy</h1>
        <p className="auth-form__subtitle">Create an account to start tracking</p>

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
            minLength={6}
          />
        </div>

        <Button type="submit" variant="danger" className="auth-form__submit">
          {isLoading ? "Creating account..." : "Sign Up"}
        </Button>

        {error && <p className="auth-form__error">{error}</p>}

        <p className="auth-form__switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
