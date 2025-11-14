


import React, { useContext, useEffect, useState } from "react";
import AppContext from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, decreaseQty, addToCart, removeFromCart, clearCart } =
    useContext(AppContext);
  const [qty, setQty] = useState(0);
  const [price, setPrice] = useState(0);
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

  const handleQtyChange = (productId, currentQty, delta) => {
    if (delta < 0 && currentQty === 1) {
      if (window.confirm("Remove this item from cart?")) {
        removeFromCart(productId);
      }
    } else {
      if (delta > 0) {
        const item = cart.items.find((i) => i.productId === productId);
        addToCart(
          productId,
          item.title,
          item.price / currentQty,
          1,
          item.imgSrc
        );
      } else {
        decreaseQty(productId, 1);
      }
    }
  };

  if (!cart || cart.items?.length === 0) {
    return (
      <div className="container my-5 text-center py-5">
        <div className="bg-light rounded-4 p-5 shadow-sm">
          <h2 className="text-muted mb-4">Your cart is empty</h2>
          <button
            className="btn btn-warning btn-lg px-5 fw-bold"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      {/* Cart Summary */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-6">
          <div className="alert alert-info text-center h-100 d-flex flex-column justify-content-center">
            <h5 className="fw-bold mb-1">Total Items</h5>
            <h3 className="text-primary">{qty}</h3>
          </div>
        </div>
        <div className="col-12 col-md-6">
          <div className="alert alert-warning text-center h-100 d-flex flex-column justify-content-center">
            <h5 className="fw-bold mb-1">Total Amount</h5>
            <h3 className="text-dark">₹{price.toLocaleString("en-IN")}</h3>
          </div>
        </div>
      </div>

      {/* Cart Items */}
      <div className="row g-4">
        {cart.items.map((item) => (
          <div key={item.productId} className="col-12">
            <div className="card bg-dark text-white shadow-sm border border-warning rounded-3 overflow-hidden h-100">
              <div className="row g-0 align-items-center">
                {/* Image - Left on Desktop, Top on Mobile */}
                <div className="col-12 col-md-3 text-center p-3">
                  <img
                    src={item.imgSrc}
                    alt={item.title}
                    className="img-fluid rounded"
                    style={{
                      maxHeight: "140px",
                      width: "auto",
                      objectFit: "contain",
                      border: "2px solid #ffc107",
                    }}
                  />
                </div>

                {/* Details & Actions */}
                <div className="col-12 col-md-9">
                  <div className="card-body p-3 p-md-4">
                    <h5 className="card-title text-warning fw-bold mb-2">
                      {item.title}
                    </h5>

                    <div className="row align-items-center g-3">
                      {/* Price */}
                      <div className="col-12 col-sm-4 col-lg-3">
                        <p className="mb-0 text-success fw-bold fs-5">
                          ₹{item.price.toLocaleString("en-IN")}
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="col-12 col-sm-5 col-lg-4">
                        <div className="d-flex align-items-center justify-content-center bg-secondary rounded-pill p-1">
                          <button
                            className="btn btn-sm btn-outline-light px-3"
                            onClick={() =>
                              handleQtyChange(item.productId, item.qty, -1)
                            }
                          >
                            -
                          </button>
                          <span className="mx-3 fw-bold text-white">
                            {item.qty}
                          </span>
                          <button
                            className="btn btn-sm btn-outline-light px-3"
                            onClick={() =>
                              handleQtyChange(item.productId, item.qty, 1)
                            }
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <div className="col-12 col-sm-3 col-lg-5 text-sm-end">
                        <button
                          className="btn btn-danger btn-sm px-4 fw-bold"
                          onClick={() => {
                            if (
                              window.confirm(
                                "Are you sure you want to remove this item?"
                              )
                            ) {
                              removeFromCart(item.productId);
                            }
                          }}
                        >
                          Remove
                        </button>
                        </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="text-center mt-5">
        <div className="btn-group d-inline-flex flex-column flex-sm-row gap-3">
          <button
            className="btn btn-warning btn-lg px-5 fw-bold"
            onClick={() => navigate("/shipping")}
          >
            Proceed to Checkout
          </button>
          <button
            className="btn btn-outline-danger btn-lg px-5 fw-bold"
            onClick={() => {
              if (
                window.confirm("Are you sure you want to clear the entire cart?")
              ) {
                clearCart();
              }
            }}
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;