

import React, { useContext } from "react";
import AppContext from "../../context/AppContext";
import { Link } from "react-router-dom";

const ShowProduct = () => {
  const { filteredData, addToCart } = useContext(AppContext);

  return (
    <div className="container-fluid px-4">
      <div className="row g-4 justify-content-center my-4">
        {filteredData?.map((product) => (
          <div
            key={product._id}
            className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center"
          >
            <div
              className="card text-light text-center w-100 h-100 p-2"
              style={{
                maxWidth: "330px",
                background: "#111",
                borderRadius: "16px",
                border: "1px solid #222",
                boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
                transition: "all 0.3s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.03)";
                e.currentTarget.style.boxShadow =
                  "0 6px 30px rgba(255, 255, 0, 0.25)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.4)";
              }}
            >
              <Link
                to={`/product/${product._id}`}
                className="d-flex justify-content-center align-items-center p-3"
                style={{ textDecoration: "none" }}
              >
                <img
                  src={product.imgSrc}
                  className="img-fluid"
                  alt="Product"
                  style={{
                    width: "100%",
                    height: "260px", // LARGE IMAGE HEIGHT
                    objectFit: "contain", // SAME LOOK AS YOUR SCREENSHOT
                    background: "#000",
                    borderRadius: "12px",
                    border: "3px solid yellow",
                    padding: "10px",
                    transition: "0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.04)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                />
              </Link>

              <div className="card-body">
                <h5
                  className="card-title"
                  style={{
                    minHeight: "48px",
                    fontWeight: "600",
                    color: "white",
                  }}
                >
                  {product.title}
                </h5>

                <div className="my-3 d-flex flex-wrap justify-content-center gap-2">
                  <button
                    className="btn px-3"
                    style={{
                      background: "#0059ff",
                      color: "white",
                      fontWeight: "bold",
                      borderRadius: "8px",
                    }}
                  >
                    ₹ {product.price}
                  </button>

                  <button
                    className="btn px-3"
                    style={{
                      background: "#ffc107",
                      color: "#000",
                      fontWeight: "600",
                      borderRadius: "8px",
                    }}
                    onClick={() =>
                      addToCart(
                        product._id,
                        product.title,
                        product.price,
                        product.qty,
                        product.imgSrc
                      )
                    }
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShowProduct;
