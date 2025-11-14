


import React, { useContext, useEffect, useState } from "react";
import AppContext from "../context/AppContext";

const TableProduct = ({ cart }) => {
  const { decreaseQty, addToCart, removeFromCart } = useContext(AppContext);
  const [qty, setQty] = useState(0);
  const [price, setPrice] = useState(0);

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
      <div className="text-center py-4 text-muted">
        <p>Your cart is empty.</p>
      </div>
    );
  }

  return (
    <>
      {/* Desktop: Table */}
      <div className="d-none d-md-block table-responsive">
        <table className="table table-bordered table-dark table-hover align-middle">
          <thead className="table-warning text-dark">
            <tr>
              <th className="text-center">Image</th>
              <th>Title</th>
              <th className="text-center">Price</th>
              <th className="text-center">Qty</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cart.items.map((item) => (
              <tr key={item.productId} className="hover-light">
                <td className="text-center">
                  <img
                    src={item.imgSrc}
                    alt={item.title}
                    className="rounded"
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "contain",
                      border: "2px solid #ffc107",
                    }}
                  />
                </td>
                <td className="text-light fw-semibold">{item.title}</td>
                <td className="text-center text-success fw-bold">
                  ₹{item.price.toLocaleString("en-IN")}
                </td>
                <td className="text-center text-info fw-bold">{item.qty}</td>
                <td className="text-center">
                  <div className="btn-group" role="group">
                    <button
                      className="btn btn-outline-light btn-sm"
                      onClick={() => handleQtyChange(item.productId, item.qty, -1)}
                    >
                      -
                    </button>
                    <button
                      className="btn btn-outline-light btn-sm"
                      onClick={() => handleQtyChange(item.productId, item.qty, 1)}
                    >
                      +
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm ms-2"
                      onClick={() => {
                        if (window.confirm("Remove this item?")) {
                          removeFromCart(item.productId);
                        }
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {/* Total Row */}
            <tr className="table-secondary text-dark fw-bold">
              <td colSpan="2" className="text-end pe-3">
                Total:
              </td>
              <td className="text-center">₹{price.toLocaleString("en-IN")}</td>
              <td className="text-center">{qty}</td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile: Cards */}
      <div className="d-md-none">
        <div className="row g-3">
          {cart.items.map((item) => (
            <div key={item.productId} className="col-12">
              <div className="card bg-dark text-white border border-warning rounded-3 shadow-sm h-100">
                <div className="row g-0 align-items-center p-2">
                  <div className="col-4 text-center">
                    <img
                      src={item.imgSrc}
                      alt={item.title}
                      className="img-fluid rounded"
                      style={{
                        maxHeight: "80px",
                        width: "auto",
                        objectFit: "contain",
                        border: "2px solid #ffc107",
                      }}
                    />
                  </div>
                  <div className="col-8">
                    <div className="card-body p-2">
                      <h6 className="card-title text-warning mb-1 text-truncate">
                        {item.title}
                      </h6>
                      <p className="mb-1 text-success small">
                        ₹{item.price.toLocaleString("en-IN")}
                      </p>

                      {/* Qty Controls */}
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <button
                          className="btn btn-outline-light btn-sm px-3"
                          onClick={() => handleQtyChange(item.productId, item.qty, -1)}
                        >
                          -
                        </button>
                        <span className="text-info fw-bold px-3">{item.qty}</span>
                        <button
                          className="btn btn-outline-light btn-sm px-3"
                          onClick={() => handleQtyChange(item.productId, item.qty, 1)}
                        >
                          +
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        className="btn btn-outline-danger btn-sm w-100"
                        onClick={() => {
                          if (window.confirm("Remove this item?")) {
                            removeFromCart(item.productId);
                          }
                        }}
                      >
                        Remove Item
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Total */}
        <div className="mt-4 p-3 bg-secondary text-white rounded-3 shadow-sm">
          <div className="d-flex justify-content-between fw-bold">
            <span>Total Amount:</span>
            <span className="text-success">₹{price.toLocaleString("en-IN")}</span>
          </div>
          <div className="d-flex justify-content-between fw-bold mt-1">
            <span>Total Items:</span>
            <span className="text-info">{qty}</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default TableProduct;