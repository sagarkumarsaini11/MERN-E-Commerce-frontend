

import React, { useContext, useEffect, useState } from "react";
import AppContext from "../../context/AppContext";
import { Link } from "react-router-dom";

const RelatedProduct = ({ category }) => {
  const { products, addToCart } = useContext(AppContext);
  const [relatedProduct, setRelatedProduct] = useState([]);

  useEffect(() => {
    if (category && products) {
      const filtered = products.filter(
        (p) => p?.category?.toLowerCase() === category?.toLowerCase()
      );
      setRelatedProduct(filtered);
    }
  }, [category, products]);

  // Handle Add to Cart
  const handleAddToCart = (product) => {
    addToCart(
      product._id,
      product.title,
      product.price,
      1,
      product.imgSrc
    );
    alert(`${product.title} added to cart!`);
  };

  if (!relatedProduct || relatedProduct.length === 0) {
    return null; // Hide section if no related products
  }

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4 fw-bold text-warning">
        Related Products
      </h2>

      {/* Responsive Grid */}
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4 justify-content-center">
        {relatedProduct.map((product) => (
          <div key={product._id} className="col">
            <div className="card h-100 bg-dark text-light shadow-sm hover-shadow transition border border-warning rounded-3 overflow-hidden">
              {/* Product Image */}
              <Link
                to={`/product/${product._id}`}
                className="d-block p-3 text-decoration-none"
              >
                <img
                  src={product.imgSrc}
                  className="card-img-top mx-auto d-block"
                  alt={product.title}
                  style={{
                    height: "180px",
                    width: "180px",
                    objectFit: "contain",
                    borderRadius: "12px",
                    border: "3px solid #ffc107",
                  }}
                />
              </Link>

              {/* Card Body */}
              <div className="card-body d-flex flex-column p-3">
                <h5 className="card-title text-center mb-3 flex-grow-1 text-warning">
                  {product.title}
                </h5>

                {/* Price & Button */}
                <div className="d-grid gap-2 d-md-flex justify-content-md-center">
                  <button
                    className="btn btn-primary btn-sm px-4"
                    disabled
                    style={{ cursor: "not-allowed", fontWeight: "600" }}
                  >
                    ₹{product.price.toLocaleString("en-IN")}
                  </button>
                  <button
                    className="btn btn-warning btn-sm px-4 fw-bold"
                    onClick={() => handleAddToCart(product)}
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

export default RelatedProduct;