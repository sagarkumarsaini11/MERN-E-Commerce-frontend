


import React, { useContext, useEffect, useState } from "react";
import AppContext from "../context/AppContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import TableProduct from "./TableProduct";

const Checkout = () => {
  const { cart, userAddress, url, user, clearCart } = useContext(AppContext);
  const [qty, setQty] = useState(0);
  const [price, setPrice] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let totalQty = 0;
    let totalPrice = 0;
    if (cart?.items) {
      cart.items.forEach((item) => {
        totalQty += item.qty;
        totalPrice += item.price;
      });
    }
    setQty(totalQty);
    setPrice(totalPrice);
  }, [cart]);

  const handlePayment = async () => {
    if (!userAddress) {
      alert("Please add shipping address first!");
      navigate("/shipping");
      return;
    }

    setLoading(true);
    try {
      const orderResponse = await axios.post(`${url}/payment/checkout`, {
        amount: price,
        qty: qty,
        cartItems: cart.items,
        userShipping: userAddress,
        userId: user._id,
      });

      const { orderId, amount: orderAmount } = orderResponse.data;

      const options = {
        key: "rzp_test_6yOHMKhXgzmFN0",
        amount: orderAmount * 100,
        currency: "INR",
        name: "MERN E-Commerce",
        description: "Order Payment",
        order_id: orderId,
        handler: async function (response) {
          const paymentData = {
            orderId: response.razorpay_order_id,
            paymentId: response.razorpay_payment_id,
            signature: response.razorpay_signature,
            amount: orderAmount,
            orderItems: cart?.items,
            userId: user._id,
            userShipping: userAddress,
          };

          const api = await axios.post(`${url}/payment/verify-payment`, paymentData);

          if (api.data.success) {
            clearCart();
            navigate("/orderconfirmation");
          } else {
            alert("Payment failed. Please try again.");
          }
        },
        prefill: {
          name: userAddress.fullName,
          email: user.email,
          contact: userAddress.phoneNumber,
        },
        theme: {
          color: "#ffc107",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment initiation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!cart || cart.items?.length === 0) {
    return (
      <div className="container my-5 text-center py-5">
        <div className="alert alert-warning">
          <h4>Your cart is empty!</h4>
          <button className="btn btn-primary mt-3" onClick={() => navigate("/")}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <h1 className="text-center mb-5 fw-bold text-warning display-5">
        Order Summary
      </h1>

      {/* Desktop: Table Layout */}
      <div className="d-none d-lg-block">
        <div className="table-responsive">
          <table className="table table-bordered table-dark table-hover align-middle shadow-sm">
            <thead className="table-warning text-dark">
              <tr>
                <th className="text-center" style={{ width: "55%" }}>
                  Product Details
                </th>
                <th className="text-center" style={{ width: "45%" }}>
                  Shipping Address
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4">
                  <TableProduct cart={cart} />
                  <div className="mt-3 p-3 bg-secondary rounded text-light">
                    <p className="mb-1">
                      <strong>Total Items:</strong> {qty}
                    </p>
                    <p className="mb-0 fs-5">
                      <strong>Total Amount:</strong>{" "}
                      <span className="text-dark bg-light">₹{price.toLocaleString("en-IN")}</span>
                    </p>
                  </div>
                </td>
                <td className="p-4">
                  <div className="bg-secondary p-3 rounded h-100 d-flex flex-column justify-content-center">
                    <ul className="list-unstyled text-light fw-semibold mb-0">
                      <li className="mb-2">
                        <strong>Name:</strong> {userAddress?.fullName}
                      </li>
                      <li className="mb-2">
                        <strong>Phone:</strong> {userAddress?.phoneNumber}
                      </li>
                      <li className="mb-2">
                        <strong>Address:</strong> {userAddress?.address}
                      </li>
                      <li className="mb-2">
                        <strong>City:</strong> {userAddress?.city}, {userAddress?.state}
                      </li>
                      <li className="mb-2">
                        <strong>Pincode:</strong> {userAddress?.pincode}
                      </li>
                      <li>
                        <strong>Country:</strong> {userAddress?.country}
                      </li>
                    </ul>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile: Card Layout */}
      <div className="d-lg-none">
        <div className="row g-4">
          {/* Products Card */}
          <div className="col-12">
            <div className="card bg-dark text-white border border-warning rounded-3 shadow-sm">
              <div className="card-header bg-warning text-dark fw-bold text-center">
                Your Items
              </div>
              <div className="card-body p-3">
                <TableProduct cart={cart} />
                <hr className="border-secondary" />
                <div className="d-flex justify-content-between text-light">
                  <span className="fw-bold">Total Items:</span>
                  <span>{qty}</span>
                </div>
                <div className="d-flex justify-content-between text-light mt-2">
                  <span className="fw-bold fs-5">Total:</span>
                  <span className="text-success fs-5">₹{price.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Address Card */}
          <div className="col-12">
            <div className="card bg-dark text-white border border-warning rounded-3 shadow-sm">
              <div className="card-header bg-warning text-dark fw-bold text-center">
                Delivery Address
              </div>
              <div className="card-body p-3">
                <ul className="list-unstyled text-light fw-semibold mb-0">
                  <li className="mb-2">
                    <strong>Name:</strong> {userAddress?.fullName}
                  </li>
                  <li className="mb-2">
                    <strong>Phone:</strong> {userAddress?.phoneNumber}
                  </li>
                  <li className="mb-2">
                    <strong>Address:</strong> {userAddress?.address}
                  </li>
                  <li className="mb-2">
                    <strong>Location:</strong> {userAddress?.city}, {userAddress?.state}
                  </li>
                  <li className="mb-2">
                    <strong>Pincode:</strong> {userAddress?.pincode}
                  </li>
                  <li>
                    <strong>Country:</strong> {userAddress?.country}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pay Button */}
      <div className="text-center mt-5">
        <button
          className="btn btn-success btn-lg px-5 fw-bold rounded-pill shadow-sm"
          onClick={handlePayment}
          disabled={loading}
          style={{
            minWidth: "200px",
            background: loading ? "#28a745" : "linear-gradient(45deg, #28a745, #218838)",
          }}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status"></span>
              Processing...
            </>
          ) : (
            `Pay ₹${price.toLocaleString("en-IN")} Now`
          )}
        </button>
      </div>

      {/* Back to Cart */}
      <div className="text-center mt-3">
        <button
          className="btn btn-outline-light"
          onClick={() => navigate("/cart")}
        >
          Back to Cart
        </button>
      </div>
    </div>
  );
};

export default Checkout;