import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";
import axios from "axios";
export default function Login() {
  const [showSignup, setShowSignup] = useState(false);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.first_name && showSignup) newErrors.first_name = "First name required";
    if (!form.last_name && showSignup) newErrors.last_name = "Last name required";

    if (!form.email) newErrors.email = "Email required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Enter valid email";

    if (!form.password) newErrors.password = "Password required";
    else if (form.password.length < 6)
      newErrors.password = "Min 6 characters required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const handleSubmit = async () => {
  if (!validate()) return;

  try {
    if (showSignup) {
      await axios.post("http://localhost:5000/api/signup", form);
      alert("Account created");
      setShowSignup(false);
    } else {
      const res = await axios.post("http://localhost:5000/api/login", {
        email: form.email,
        password: form.password
      });

      if (res.data.status_code==200) {
        localStorage.setItem("token",res.data.token);
        localStorage.setItem("userdata",JSON.stringify(res.data.userdata));

        navigate("/dashboard");
      }else{
        alert("user not found")
      }
    }
  } catch (err) {
    console.log(err.response?.data?.message)
    alert(err.response?.data?.message || "Server error");
  }
};


  return (
    <div className="login-page">
      <div className="bg"></div>
      <div className="overlay"></div>

      <div className="login-layout">
        <div className="login-left">
          <div className="login-card">
            <h2>{showSignup ? "Create Account" : "Welcome Back"}</h2>

            {showSignup && (
              <>
                <input
                  name="first_name"
                  placeholder="First Name"
                  value={form.first_name}
                  onChange={handleChange}
                />
                <p className="error">{errors.first_name}</p>

                <input
                  name="last_name"
                  placeholder="Last Name"
                  value={form.last_name}
                  onChange={handleChange}
                />
                <p className="error">{errors.last_name}</p>
              </>
            )}

            <input
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />
            <p className="error">{errors.email}</p>

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />
            <p className="error">{errors.password}</p>

            <button onClick={handleSubmit}>
              {showSignup ? "Create Account" : "Login"}
            </button>

            <p className="switch">
              {showSignup ? "Already have an account?" : "New user?"}
              <span onClick={() => setShowSignup(!showSignup)}>
                {showSignup ? " Sign In" : " Create Account"}
              </span>
            </p>
          </div>
        </div>

        <div className="login-right">
          <h2>Why Join VoyAir?</h2>
          <p>✈️ Book flights easily</p>
          <p>🎁 Earn rewards</p>
          <p>⚡ Fast check-in</p>
          <p>💎 Premium experience</p>
        </div>
      </div>
    </div>
  );
}
