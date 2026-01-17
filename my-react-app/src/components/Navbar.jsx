import React from "react";

const Navbar = () => {
  return (
    <div>
      <ul
        style={{
          listStyleType: "none",
          backgroundColor: "#eee",
          display: "flex",
          fontSize: "24px",
          padding: "10px",
          top: 0,
          position: "sticky",
          gap: "20px",
        }}
      >
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/contact">Contact</a>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
