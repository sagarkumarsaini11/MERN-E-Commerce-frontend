

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import RelatedProduct from "./RelatedProduct";

const ProductDetails = () => {
  const [product, setProduct] = useState(null);
  const { id } = useParams();
  const url = "https://e-commerce-web-wgz0.onrender.com/api";

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const api = await axios.get(`${url}/product/${id}`, {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        });
        setProduct(api.data.product);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchProduct();
  }, [id]);

  // Loading state
  if (!product) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Product Details Section */}
      <div className="container my-5">
        <div className="row g-4 align-items-center">
          {/* Product Image - Left on Desktop, Top on Mobile */}
          <div className="col-12 col-md-5 col-lg-4 text-center">
            <img
              src={product.imgSrc}
              alt={product.title}
              className="img-fluid rounded"
              style={{
                maxHeight: "350px",
                width: "100%",
                objectFit: "contain",
                border: "3px solid #ffc107",
                borderRadius: "12px",
              }}
            />
          </div>

          {/* Product Info - Right on Desktop, Bottom on Mobile */}
          <div className="col-12 col-md-7 col-lg-8">
            <div className="p-3 p-md-0">
              <h1 className="display-6 fw-bold text-primary mb-3">
                {product.title}
              </h1>
              <p className="lead text-muted mb-4">{product.description}</p>

              <h2 className="text-success fw-bold mb-4">
                ₹{product.price.toLocaleString("en-IN")}
              </h2>

              {/* Action Buttons */}
              <div className="d-grid d-md-flex gap-3 justify-content-md-start">
                <button
                  className="btn btn-danger btn-lg px-5"
                  style={{ fontWeight: "600" }}
                >
                  Buy Now
                </button>
                <button
                  className="btn btn-warning btn-lg px-5"
                  style={{ fontWeight: "600" }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="container-fluid bg-light py-5 mt-5">
        <RelatedProduct category={product.category} />
      </div>
    </>
  );
};

export default ProductDetails;
