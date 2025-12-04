import React from "react";
import "./Header.css";

import Behance from "../../assets/black/behance.png";
import Dribbble from "../../assets/black/dribbble.png";
import Linkedin from "../../assets/black/linkedin.png";
import Github from "../../assets/black/github.png";

function Header() {
  return (
    <div>
      <div className="growthzi6-header">
        <h3>
          <span>	&mdash;&mdash; Hello, I'm✌️</span>
        </h3>
        <h1>
          <span>Vaibhav</span>
          <span>Rautela</span>
        </h1>
        <h6>
          <span>Product Designer | Based on Germany</span>
        </h6>

        <button className="growthzi6-header-button-talk">Let's Talk</button>
        <button className="growthzi6-header-button-work">My Work</button>
      </div>
      <div className="growthzi6-header-below-text">
        <h1>1.2k+ </h1> Worldwide client |
        <img src={Behance} className="growthzi6-header-footer-logo" />
        <img src={Dribbble} className="growthzi6-header-footer-logo"/>
        <img src={Github} className="growthzi6-header-footer-logo"/>
        <img src={Linkedin} className="growthzi6-header-footer-logo"/>
      </div>
    </div>
  );
}

export default Header;
