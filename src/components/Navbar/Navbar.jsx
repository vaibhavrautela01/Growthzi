import React from "react";
import Logo from "../../assets/Logo.jpg";
import "./Navbar.css";
import Wrong from "../../assets/wrong.png";
import Linkdin from "../../assets/linkdin.png";
import Dribble from "../../assets/dribble.png";
import Behance from "../../assets/behance.png";
import Git from "../../assets/github.png";

function Navbar() {
  
  const [open, setOpen]=React.useState(true);

  const openMenu = () => {
    setOpen(!open);
  };
  
  
  return (
    <nav className="growthzi6-navbar">
      
      
      <div className="growthzi6-navbar-left">
        <img src={Logo} alt="Logo" className="growthzi6-navbar-logo" />
        <h1 className="growthzi6-navbar-brand">PEREZ</h1>
      </div>

     
      <div className="growthzi6-navbar-right">
<a href="#contact" className="growthzi6-navbar-cta">Let’s Talk ↗</a>

        <div className="growthzi6-navbar-hamburger"  onClick={openMenu}>
          <span></span>
          <span></span>
        </div>
      </div>


       <div className={`growthzi6-mobile-menu ${open ? "growthzi6-mobile-menu--open" : ""}`}>
        <a onClick={openMenu} className="growthzi6-mobile-menu-cross">
          <img src={Wrong} className="growthzi6-menu-cross-logo" alt="Close Menu" />
        </a>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#projects">Blog</a>
        <a href="#contact">Contact</a>
        <div className="growthzi6-mobile-footer">
          <img src={Behance} alt="Logo" className="growthzi6-slider-footer-logo" />
          <img src={Linkdin} alt="Logo" className="growthzi6-slider-footer-logo" />
          <img src={Dribble} alt="Logo" className="growthzi6-slider-footer-logo" />
          <img src={Git} alt="Logo" className="growthzi6-slider-footer-logo" />
        </div>
      </div>

    </nav>
  );
}

export default Navbar;
