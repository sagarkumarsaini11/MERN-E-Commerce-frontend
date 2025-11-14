


import React, { useContext, useEffect, useState } from "react";
import AppContext from "../context/AppContext";
import ShowOrderProduct from "./ShowOrderProduct";
import { Link } from "react-router-dom";

const OrderConfirmation = () => {
  const { userOrder } = useContext(AppContext);
  const [latestOrder, setLatestOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userOrder && userOrder.length > 0) {
      setLatestOrder(userOrder[0]); // Latest order
    }
    setLoading(false);
  }, [userOrder]);

  if (loading) {
    return (
      <div className="container my-5 text-center py-5">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!latestOrder) {
    return (
      <div className="container my-5 text-center py-5">
        <div className="alert alert-warning">
          <h4>No order found!</h4>
          <Link to="/" className="btn btn-primary mt-3">
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      {/* Success Header */}
      <div className="text-center mb-5 p-4 bg-success text-white rounded-3 shadow-lg">
        <div className="display-1">Success</div>
        <h1 className="display-5 fw-bold">Order Confirmed!</h1>
        <p className="lead">Your order has been placed successfully.</p>
        <p className="mb-0">It will be delivered in 3-5 business daysings.</p>
      </div>

      {/* Desktop: Table Layout */}
      <div className="d-none d-lg-block">
        <div className="table-responsive">
          <table className="table table-bordered table-dark table-hover align-middle shadow-sm">
            <thead className="table-warning text-dark">
              <tr>
                <th className="text-center" style={{ width: "55%" }}>
                  Ordered Items
                </th>
                <th className="text-center" style={{ width: "45%" }}>
                  Order & Shipping Details
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4">
                  <ShowOrderProduct items={latestOrder.orderItems} />
                  <div className="mt-3 p-3 bg-secondary rounded text-light">
                    <p className="mb-1">
                      <strong>Order ID:</strong> {latestOrder.orderId}
                    </p>
                    <p className="mb-0">
                      <strong>Payment:</strong>{" "}
                      <span className="badge bg-success">Paid</span>
                    </p>
                  </div>
                </td>
                <td className="p-4">
                  <div className="bg-secondary p-3 rounded h-100 d-flex flex-column justify-content-center">
                    <ul className="list-unstyled text-light fw-semibold mb-0">
                      <li className="mb-2">
                        <strong>Name:</strong> {latestOrder.userShipping?.fullName}
                      </li>
                      <li className="mb-2">
                        <strong>Phone:</strong> {latestOrder.userShipping?.phoneNumber}
                      </li>
                      <li className="mb-2">
                        <strong>Address:</strong> {latestOrder.userShipping?.address}
                      </li>
                      <li className="mb-2">
                        <strong>City:</strong> {latestOrder.userShipping?.city},{" "}
                        {latestOrder.userShipping?.state}
                      </li>
                      <li className="mb-2">
                        <strong>Pincode:</strong> {latestOrder.userShipping?.pincode}
                      </li>
                      <li>
                        <strong>Country:</strong> {latestOrder.userShipping?.country}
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
          {/* Items Card */}
          <div className="col-12">
            <div className="card bg-dark text-white border border-warning rounded-3 shadow-sm">
              <div className="card-header bg-warning text-dark fw-bold text-center">
                Your Order
              </div>
              <div className="card-body p-3">
                <ShowOrderProduct items={latestOrder.orderItems} />
                <hr className="border-secondary" />
                <div className="text-light">
                  <p className="mb-1">
                    <strong>Order ID:</strong> {latestOrder.orderId}
                  </p>
                  <p className="mb-0">
                    <strong>Status:</strong>{" "}
                    <span className="badge bg-success">Paid</span>
                  </p>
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
                    <strong>Name:</strong> {latestOrder.userShipping?.fullName}
                  </li>
                  <li className="mb-2">
                    <strong>Phone:</strong> {latestOrder.userShipping?.phoneNumber}
                  </li>
                  <li className="mb-2">
                    <strong>Address:</strong> {latestOrder.userShipping?.address}
                  </li>
                  <li className="mb-2">
                    <strong>Location:</strong> {latestOrder.userShipping?.city},{" "}
                    {latestOrder.userShipping?.state}
                  </li>
                  <li className="mb-2">
                    <strong>Pincode:</strong> {latestOrder.userShipping?.pincode}
                  </li>
                  <li>
                    <strong>Country:</strong> {latestOrder.userShipping?.country}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="text-center mt-5">
        <Link
          to="/"
          className="btn btn-warning btn-lg px-5 fw-bold rounded-pill shadow-sm"
        >
          Continue Shopping
        </Link>
      </div>

      <div className="text-center mt-3">
        <Link
          to="/profile"
          className="btn btn-outline-light"
        >
          View All Orders
        </Link>
      </div>
    </div>
  );
};

export default OrderConfirmation;