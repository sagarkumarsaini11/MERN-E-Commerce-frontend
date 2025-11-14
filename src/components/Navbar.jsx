



import React, { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import AppContext from "../context/AppContext";

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const { setFilteredData, products, logout, isAuthenticated, cart } =
    useContext(AppContext);

  const filterbyCategory = (cat) => {
    setFilteredData(
      products.filter(
        (data) => data.category.toLowerCase() === cat.toLowerCase()
      )
    );
    setIsFilterOpen(false);
  };

  const filterbyPrice = (price) => {
    setFilteredData(products.filter((data) => data.price >= price));
    setIsFilterOpen(false);
  };

  const submitHandler = (e) => {
    e.preventDefault();
    navigate(`/product/search/${searchTerm}`);
    setSearchTerm("");
    setIsMenuOpen(false);
  };

  const resetFilter = () => {
    setFilteredData(products);
    setIsFilterOpen(false);
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container-fluid">
          {/* Logo */}
          <Link className="navbar-brand fw-bold" to="/">
            MERN E-Commerce
          </Link>

          {/* Mobile Toggler */}
          <div className="d-flex align-items-center d-lg-none">
            {/* Cart Icon (Mobile) */}
            {isAuthenticated && (
              <Link
                to="/cart"
                className="btn btn-outline-light position-relative me-2"
              >
                <span className="material-symbols-outlined">shopping_cart</span>
                {cart?.items?.length > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {cart?.items?.length}
                  </span>
                )}
              </Link>
            )}

            {/* Hamburger */}
            <button
              className="navbar-toggler border-0"
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>

          {/* Collapsible Menu */}
          <div
            className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`}
            id="navbarContent"
          >
            {/* Search Bar */}
            <form className="d-flex mx-auto my-2 my-lg-0" onSubmit={submitHandler}>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-0 text-white">
                  <span className="material-symbols-outlined">search</span>
                </span>
                <input
                  className="form-control me-2"
                  style={{ maxWidth: "300px" }}
                  type="search"
                  placeholder="Search Products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </form>

            {/* Right Side Buttons (Desktop) */}
            <div className="ms-auto d-none d-lg-flex align-items-center">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/cart"
                    className="btn btn-primary position-relative mx-2"
                  >
                    <span className="material-symbols-outlined">
                      shopping_cart
                    </span>
                    {cart?.items?.length > 0 && (
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                        {cart?.items?.length}
                      </span>
                    )}
                  </Link>
                  <Link to="/profile" className="btn btn-info mx-2">
                    Profile
                  </Link>
                  <button
                    className="btn btn-danger mx-2"
                    onClick={() => {
                      logout();
                      navigate("/");
                      setIsMenuOpen(false);
                    }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-secondary mx-2">
                    Login
                  </Link>
                  <Link to="/register" className="btn btn-info mx-2">
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Sub Bar - Filters (Only on Home) */}
      {location.pathname === "/" && (
        <div className="bg-secondary text-white">
          <div className="container-fluid">
            {/* Mobile Filter Toggle */}
            <div className="d-lg-none p-2">
              <button
                className="btn btn-sm btn-outline-light w-100 d-flex justify-content-between align-items-center"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
              >
                <span>Filters</span>
                <span className="material-symbols-outlined">
                  {isFilterOpen ? "expand_less" : "expand_more"}
                </span>
              </button>
            </div>

            {/* Filter Items */}
            <div
              className={`d-flex flex-wrap justify-content-center gap-2 p-2 ${
                isFilterOpen ? "d-flex" : "d-none d-lg-flex"
              }`}
            >
              <button className="btn btn-sm btn-outline-light" onClick={resetFilter}>
                No Filter
              </button>
              <button
                className="btn btn-sm btn-outline-light"
                onClick={() => filterbyCategory("mobiles")}
              >
                Mobiles
              </button>
              <button
                className="btn btn-sm btn-outline-light"
                onClick={() => filterbyCategory("laptops")}
              >
                Laptops
              </button>
              <button
                className="btn btn-sm btn-outline-light"
                onClick={() => filterbyCategory("cameras")}
              >
                Cameras
              </button>
              <button
                className="btn btn-sm btn-outline-light"
                onClick={() => filterbyCategory("headphones")}
              >
                Headphones
              </button>
              <button
                className="btn btn-sm btn-outline-light"
                onClick={() => filterbyPrice(15999)}
              >
                ₹15,999+
              </button>
              <button
                className="btn btn-sm btn-outline-light"
                onClick={() => filterbyPrice(25999)}
              >
                ₹25,999+
              </button>
              <button
                className="btn btn-sm btn-outline-light"
                onClick={() => filterbyPrice(49999)}
              >
                ₹49,999+
              </button>
              <button
                className="btn btn-sm btn-outline-light"
                onClick={() => filterbyPrice(69999)}
              >
                ₹69,999+
              </button>
              <button
                className="btn btn-sm btn-outline-light"
                onClick={() => filterbyPrice(89999)}
              >
                ₹89,999+
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Auth Buttons (Only when menu is open) */}
      {isAuthenticated && isMenuOpen && (
        <div className="d-lg-none bg-dark text-white p-3 border-top">
          <div className="d-flex justify-content-center gap-2 flex-wrap">
            <Link
              to="/profile"
              className="btn btn-info btn-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              Profile
            </Link>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => {
                logout();
                navigate("/");
                setIsMenuOpen(false);
              }}
            >
              Logout
            </button>
          </div>
        </div>
      )}

      {!isAuthenticated && isMenuOpen && (
        <div className="d-lg-none bg-dark text-white p-3 border-top">
          <div className="d-flex justify-content-center gap-2">
            <Link
              to="/login"
              className="btn btn-secondary btn-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              Login
            </Link>
            <Link
              to="/register"
              className="btn btn-info btn-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;