


import React, { useEffect, useState } from "react";

const ShowOrderProduct = ({ items }) => {
  const [qty, setQty] = useState(0);
  const [price, setPrice] = useState(0);

  useEffect(() => {
    let totalQty = 0;
    let totalPrice = 0;
    if (items && items.length > 0) {
      items.forEach((item) => {
        totalQty += item.qty;
        totalPrice += item.price;
      });
    }
    setQty(totalQty);
    setPrice(totalPrice);
  }, [items]);

  if (!items || items.length === 0) {
    return (
      <div className="text-center py-3 text-muted">
        <p>No items in this order.</p>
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
            </tr>
          </thead>
          <tbody>
            {items.map((product) => (
              <tr key={product._id} className="hover-light">
                <td className="text-center">
                  <img
                    src={product.imgSrc}
                    alt={product.title}
                    className="rounded"
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "contain",
                      border: "2px solid #ffc107",
                    }}
                  />
                </td>
                <td className="text-light fw-semibold">{product.title}</td>
                <td className="text-center text-success fw-bold">
                  ₹{product.price.toLocaleString("en-IN")}
                </td>
                <td className="text-center text-info fw-bold">{product.qty}</td>
              </tr>
            ))}
            {/* Total Row */}
            <tr className="table-secondary text-dark fw-bold">
              <td colSpan="2" className="text-end pe-3">
                Total:
              </td>
              <td className="text-center">₹{price.toLocaleString("en-IN")}</td>
              <td className="text-center">{qty}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile: Cards */}
      <div className="d-md-none">
        <div className="row g-3">
          {items.map((product) => (
            <div key={product._id} className="col-12">
              <div className="card bg-dark text-white border border-warning rounded-3 shadow-sm h-100">
                <div className="row g-0 align-items-center p-2">
                  <div className="col-4 text-center">
                    <img
                      src={product.imgSrc}
                      alt={product.title}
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
                        {product.title}
                      </h6>
                      <div className="d-flex justify-content-between text-light small">
                        <span>₹{product.price.toLocaleString("en-IN")}</span>
                        <span className="text-info">Qty: {product.qty}</span>
                      </div>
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

export default ShowOrderProduct;