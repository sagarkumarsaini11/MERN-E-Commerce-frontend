


import React, { useContext, useState } from "react";
import AppContext from "../../context/AppContext";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useContext(AppContext);
  const [formData, setFormData] = useState({
    name: "",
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
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const result = await register(formData.name, formData.email, formData.password);

    if (result.success) {
      navigate("/login");
    } else {
      // Optional: Show error from backend
      if (result.message) {
        setErrors({ submit: result.message });
      }
    }
  };

  const { name, email, password } = formData;

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
          <div
            className="card shadow-lg border-0 rounded-4"
            style={{
              border: "3px solid #ffc107",
              background: "linear-gradient(135deg, #1a1a1a, #2d2d2d)",
              color: "#fff",
            }}
          >
            <div className="card-body p-4 p-md-5">
              <h2 className="text-center mb-4 fw-bold text-warning">
                User Register
              </h2>

              {errors.submit && (
                <div className="alert alert-danger text-center" role="alert">
                  {errors.submit}
                </div>
              )}

              <form onSubmit={submitHandler}>
                {/* Name Field */}
                <div className="mb-3">
                  <label htmlFor="name" className="form-label fw-semibold">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className={`form-control form-control-lg rounded-pill ${
                      errors.name ? "is-invalid" : ""
                    }`}
                    id="name"
                    name="name"
                    value={name}
                    onChange={onChangeHandler}
                    placeholder="Enter your name"
                  />
                  {errors.name && (
                    <div className="invalid-feedback">{errors.name}</div>
                  )}
                </div>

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
                    Register Now
                  </button>
                </div>

                <div className="text-center mt-3">
                  <small className="text-light">
                    Already have an account?{" "}
                    <a href="/login" className="text-warning fw-bold text-decoration-none">
                      Login here
                    </a>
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

export default Register;