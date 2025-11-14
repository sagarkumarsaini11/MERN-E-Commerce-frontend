

import React, { useContext, useState } from "react";
import AppContext from "../../context/AppContext";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AppContext);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error on typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const result = await login(formData.email, formData.password);

    if (result.success) {
      navigate("/");
    } else {
      setErrors({ submit: result.message || "Invalid email or password" });
    }
  };

  const { email, password } = formData;

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
          <div
            className="card shadow-lg border-0 rounded-4 overflow-hidden"
            style={{
              border: "3px solid #ffc107",
              background: "linear-gradient(135deg, #1a1a1a, #2d2d2d)",
              color: "#fff",
            }}
          >
            <div className="card-body p-4 p-md-5">
              <h2 className="text-center mb-4 fw-bold text-warning">
                User Login
              </h2>

              {errors.submit && (
                <div className="alert alert-danger text-center small" role="alert">
                  {errors.submit}
                </div>
              )}

              <form onSubmit={submitHandler}>
                {/* Email Field */}
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className={`form-control form-control-lg rounded-pill ${
                      errors.email ? "is-invalid" : ""
                    }`}
                    id="email"
                    name="email"
                    value={email}
                    onChange={onChangeHandler}
                    placeholder="name@example.com"
                  />
                  {errors.email && (
                    <div className="invalid-feedback">{errors.email}</div>
                  )}
                </div>

                {/* Password Field */}
                <div className="mb-4">
                  <label htmlFor="password" className="form-label fw-semibold">
                    Password
                  </label>
                  <input
                    type="password"
                    className={`form-control form-control-lg rounded-pill ${
                      errors.password ? "is-invalid" : ""
                    }`}
                    id="password"
                    name="password"
                    value={password}
                    onChange={onChangeHandler}
                    placeholder="••••••••"
                  />
                  {errors.password && (
                    <div className="invalid-feedback">{errors.password}</div>
                  )}
                </div>

                {/* Submit Button */}
                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg rounded-pill fw-bold text-uppercase shadow-sm"
                    style={{
                      background: "linear-gradient(45deg, #007bff, #0056b3)",
                      border: "none",
                    }}
                  >
                    Login Now
                  </button>
                </div>

                {/* Register Link */}
                <div className="text-center mt-4">
                  <small className="text-light">
                    Don't have an account?{" "}
                    <Link
                      to="/register"
                      className="text-warning fw-bold text-decoration-none"
                    >
                      Register here
                    </Link>
                  </small>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;