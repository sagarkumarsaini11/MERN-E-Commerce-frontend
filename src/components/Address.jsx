

import React, { useContext, useState } from "react";
import AppContext from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Address = () => {
  const navigate = useNavigate();
  const { shippingAddress, userAddress } = useContext(AppContext);
  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
    phoneNumber: "",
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
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.country.trim()) newErrors.country = "Country is required";
    if (!formData.pincode.trim()) newErrors.pincode = "Pincode is required";
    else if (!/^\d{6}$/.test(formData.pincode))
      newErrors.pincode = "Pincode must be 6 digits";
    if (!formData.phoneNumber.trim()) newErrors.phoneNumber = "Phone is required";
    else if (!/^\d{10}$/.test(formData.phoneNumber))
      newErrors.phoneNumber = "Phone must be 10 digits";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const result = await shippingAddress(
      formData.fullName,
      formData.address,
      formData.city,
      formData.state,
      formData.country,
      formData.pincode,
      formData.phoneNumber
    );

    if (result.success) {
      navigate("/checkout");
    } else {
      setErrors({ submit: result.message || "Failed to save address" });
    }
  };

  const { fullName, address, city, state, country, pincode, phoneNumber } = formData;

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10 col-xl-8">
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
                Shipping Address
              </h2>

              {errors.submit && (
                <div className="alert alert-danger text-center" role="alert">
                  {errors.submit}
                </div>
              )}

              <form onSubmit={submitHandler}>
                {/* Row 1: Full Name, Country, State */}
                <div className="row g-3">
                  <div className="col-12 col-md-4">
                    <label className="form-label fw-semibold">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={fullName}
                      onChange={onChangeHandler}
                      className={`form-control form-control-lg rounded-pill ${
                        errors.fullName ? "is-invalid" : ""
                      }`}
                      placeholder="John Doe"
                    />
                    {errors.fullName && (
                      <div className="invalid-feedback">{errors.fullName}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-4">
                    <label className="form-label fw-semibold">Country</label>
                    <input
                      type="text"
                      name="country"
                      value={country}
                      onChange={onChangeHandler}
                      className={`form-control form-control-lg rounded-pill ${
                        errors.country ? "is-invalid" : ""
                      }`}
                      placeholder="India"
                    />
                    {errors.country && (
                      <div className="invalid-feedback">{errors.country}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-4">
                    <label className="form-label fw-semibold">State</label>
                    <input
                      type="text"
                      name="state"
                      value={state}
                      onChange={onChangeHandler}
                      className={`form-control form-control-lg rounded-pill ${
                        errors.state ? "is-invalid" : ""
                      }`}
                      placeholder="Maharashtra"
                    />
                    {errors.state && (
                      <div className="invalid-feedback">{errors.state}</div>
                    )}
                  </div>
                </div>

                {/* Row 2: City, Pincode, Phone */}
                <div className="row g-3 mt-2">
                  <div className="col-12 col-md-4">
                    <label className="form-label fw-semibold">City</label>
                    <input
                      type="text"
                      name="city"
                      value={city}
                      onChange={onChangeHandler}
                      className={`form-control form-control-lg rounded-pill ${
                        errors.city ? "is-invalid" : ""
                      }`}
                      placeholder="Mumbai"
                    />
                    {errors.city && (
                      <div className="invalid-feedback">{errors.city}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-4">
                    <label className="form-label fw-semibold">Pincode</label>
                    <input
                      type="text"
                      name="pincode"
                      value={pincode}
                      onChange={onChangeHandler}
                      maxLength="6"
                      className={`form-control form-control-lg rounded-pill ${
                        errors.pincode ? "is-invalid" : ""
                      }`}
                      placeholder="400001"
                    />
                    {errors.pincode && (
                      <div className="invalid-feedback">{errors.pincode}</div>
                    )}
                  </div>

                  <div className="col-12 col-md-4">
                    <label className="form-label fw-semibold">Phone Number</label>
                    <input
                      type="text"
                      name="phoneNumber"
                      value={phoneNumber}
                      onChange={onChangeHandler}
                      maxLength="10"
                      className={`form-control form-control-lg rounded-pill ${
                        errors.phoneNumber ? "is-invalid" : ""
                      }`}
                      placeholder="9876543210"
                    />
                    {errors.phoneNumber && (
                      <div className="invalid-feedback">{errors.phoneNumber}</div>
                    )}
                  </div>
                </div>

                {/* Address Textarea */}
                <div className="mt-3">
                  <label className="form-label fw-semibold">Full Address / Nearby</label>
                  <textarea
                    name="address"
                    value={address}
                    onChange={onChangeHandler}
                    rows="3"
                    className={`form-control form-control-lg rounded-3 ${
                      errors.address ? "is-invalid" : ""
                    }`}
                    placeholder="123 Main St, Near ABC Mall..."
                  />
                  {errors.address && (
                    <div className="invalid-feedback">{errors.address}</div>
                  )}
                </div>

                {/* Submit Button */}
                <div className="d-grid mt-4">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg rounded-pill fw-bold text-uppercase shadow-sm"
                    style={{
                      background: "linear-gradient(45deg, #007bff, #0056b3)",
                      border: "none",
                    }}
                  >
                    Save & Continue
                  </button>
                </div>
              </form>

              {/* Use Old Address Button */}
              {userAddress && (
                <div className="d-grid mt-3">
                  <button
                    className="btn btn-outline-warning btn-lg rounded-pill fw-bold"
                    onClick={() => navigate("/checkout")}
                  >
                    Use Saved Address
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Address;