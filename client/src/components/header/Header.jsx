import React from "react";
import "./header.css";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate ? useNavigate() : null;
  const handleHomeClick = () => {
    if (navigate) navigate("/");
  };
  return (
    <header className="header">
      <div className="header-left" onClick={handleHomeClick} style={{cursor: 'pointer'}}>
        <span className="header-logo">MyLogo</span>
      </div>
      <div className="header-right">
        <span className="header-name">Ali Murtaza</span>
        <img src={process.env.PUBLIC_URL + "/assets/Auth.jpg"} alt="Ali Murtaza" className="header-img" />
      </div>
    </header>
  );
};

export default Header;
