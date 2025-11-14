


import React, { useContext, useState } from "react";
import AppContext from "../../context/AppContext";
import ShowOrderProduct from "../ShowOrderProduct";

const Profile = () => {
  const { user, userOrder } = useContext(AppContext);
  const [expandedOrder, setExpandedOrder] = useState(null);

  const toggleOrder = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  if (!user) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      {/* User Greeting */}
      <div className="text-center mb-5 p-4 bg-dark text-white rounded-3 shadow">
        <h1 className="display-5 fw-bold text-warning">Welcome, {user.name}!</h1>
        <p className="lead text-info">{user.email}</p>
        <h4 className="mt-3">
          <span className="badge bg-success fs-5">
            Total Orders: {userOrder?.length || 0}
          </span>
        </h4>
      </div>

      {/* Orders Section */}
      {userOrder && userOrder.length > 0 ? (
        <>
          {/* Desktop Table - Hidden on Mobile */}
          <div className="d-none d-lg-block">
            <div className="table-responsive">
              <table className="table table-bordered table-dark table-hover align-middle">
                <thead className="table-primary text-dark">
                  <tr>
                    <th className="text-center" style={{ width: "45%" }}>
                      Ordered Items
                    </th>
                    <th className="text-center" style={{ width: "55%" }}>
                      Order & Shipping Details
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {userOrder.map((order) => (
                    <tr key={order._id} className="align-middle">
                      <td>
                        <ShowOrderProduct items={order.orderItems} />
                      </td>
                      <td>
                        <ul className="list-unstyled mb-0 fw-semibold text-light">
                          <li>
                            <strong>Order ID:</strong> {order.orderId}
                          </li>
                          <li>
                            <strong>Payment ID:</strong> {order.paymentId}
                          </li>
                          <li>
                            <strong>Status:</strong>{" "}
                            <span
                              className={`badge ${
                                order.payStatus === "paid"
                                  ? "bg-success"
                                  : "bg-warning"
                              }`}
                            >
                              {order.payStatus}
                            </span>
                          </li>
                          <hr className="my-2 border-secondary" />
                          <li>
                            <strong>Name:</strong> {order.userShipping?.fullName}
                          </li>
                          <li>
                            <strong>Phone:</strong> {order.userShipping?.phoneNumber}
                          </li>
                          <li>
                            <strong>Address:</strong> {order.userShipping?.address},{" "}
                            {order.userShipping?.pincode}
                          </li>
                          <li>
                            <strong>City/State:</strong> {order.userShipping?.city},{" "}
                            {order.userShipping?.state}
                          </li>
                          <li>
                            <strong>Country:</strong> {order.userShipping?.country}
                          </li>
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards - Hidden on Desktop */}
          <div className="d-lg-none">
            {userOrder.map((order) => (
              <div
                key={order._id}
                className="card bg-dark text-white mb-4 shadow-sm border border-warning rounded-3 overflow-hidden"
              >
                <div
                  className="card-header bg-gradient text-warning fw-bold d-flex justify-content-between align-items-center cursor-pointer"
                  onClick={() => toggleOrder(order._id)}
                  style={{ cursor: "pointer" }}
                >
                  <span>Order: {order.orderId}</span>
                  <span className="material-symbols-outlined">
                    {expandedOrder === order._id
                      ? "expand_less"
                      : "expand_more"}
                  </span>
                </div>

                <div
                  className={`collapse ${expandedOrder === order._id ? "show" : ""}`}
                >
                  <div className="card-body p-3">
                    {/* Ordered Items */}
                    <div className="mb-3">
                      <h6 className="text-info fw-bold">Items:</h6>
                      <ShowOrderProduct items={order.orderItems} />
                    </div>

                    <hr className="border-secondary" />

                    {/* Order & Shipping Info */}
                    <div>
                      <h6 className="text-info fw-bold">Details:</h6>
                      <ul className="list-unstyled small">
                        <li>
                          <strong>Payment:</strong> {order.paymentId}
                        </li>
                        <li>
                          <strong>Status:</strong>{" "}
                          <span
                            className={`badge ${
                              order.payStatus === "paid" ? "bg-success" : "bg-warning"
                            }`}
                          >
                            {order.payStatus}
                          </span>
                        </li>
                        <li>
                          <strong>Name:</strong> {order.userShipping?.fullName}
                        </li>
                        <li>
                          <strong>Phone:</strong> {order.userShipping?.phoneNumber}
                        </li>
                        <li>
                          <strong>Address:</strong> {order.userShipping?.address}
                        </li>
                        <li>
                          <strong>Pincode:</strong> {order.userShipping?.pincode}
                        </li>
                        <li>
                          <strong>Location:</strong> {order.userShipping?.city},{" "}
                          {order.userShipping?.state}, {order.userShipping?.country}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-5">
          <div className="alert alert-info d-inline-block">
            <h5>No orders yet!</h5>
            <p className="mb-0">Start shopping to see your orders here.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;