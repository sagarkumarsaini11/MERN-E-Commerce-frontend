



import React, { useContext, useEffect, useState } from "react";
import AppContext from "../../context/AppContext";
import { Link, useParams } from "react-router-dom";

const SearchProduct = () => {
  const { products } = useContext(AppContext);
  const [searchProduct, setSearchProduct] = useState([]);
  const { term } = useParams();

  useEffect(() => {
    const filtered = products.filter((data) =>
      data?.title?.toLowerCase().includes(term?.toLowerCase())
    );
    setSearchProduct(filtered);
  }, [term, products]);

  // Loading or No Results
  if (!term) {
    return (
      <div className="container my-5 text-center">
        <p className="text-muted">Enter a search term...</p>
      </div>
    );
  }

  if (searchProduct.length === 0) {
    return (
      <div className="container my-5 text-center">
        <div className="alert alert-info" role="alert">
          No products found for "<strong>{term}</strong>"
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      {/* Search Results Header */}
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">
          Search Results for: <span className="text-dark">"{term}"</span>
        </h2>
        <p className="text-muted">{searchProduct.length} product(s) found</p>
      </div>

      {/* Responsive Grid */}
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4 justify-content-center">
        {searchProduct.map((product) => (
          <div key={product._id} className="col">
            <div className="card h-100 bg-dark text-light shadow-sm hover-shadow transition">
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
                <h5 className="card-title text-center mb-3 flex-grow-1">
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
                  <button className="btn btn-warning btn-sm px-4 fw-bold">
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

export default SearchProduct;