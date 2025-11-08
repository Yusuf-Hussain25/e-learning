import React from "react";
import { Link } from "react-router-dom";
import "./header.css";

const Header = ({ isAuth }) => {
  return (
    <header className="header">
      <Link to="/" className="logo">
        CodeMentor
      </Link>
      <div className="nav-wrapper">
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/about">About</Link>
          {isAuth && <Link to="/account">Dashboard</Link>}
        </nav>
        <div className="header-actions">
          {isAuth ? (
            <Link to="/account" className="common-btn secondary">
              My Portal
            </Link>
          ) : (
            <>
              <Link to="/login" className="common-btn secondary">
                Sign In
              </Link>
              <Link to="/register" className="common-btn">
                Join Now
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
