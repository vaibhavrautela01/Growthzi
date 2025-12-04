import React from "react";
import "./Footer.css";

/*
 If you want to use the screenshot or a decorative image that you uploaded during this session,
 the file path used here is the local path from your session:
 '/mnt/data/2031ef55-ce82-4783-98b5-9a97dd0081b4.png'
 Replace with your hosted URL when deploying.
*/
const screenshotUrl = "/mnt/data/2031ef55-ce82-4783-98b5-9a97dd0081b4.png";

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="cta-col">
            <h2 className="cta-heading">
              Let’s work
              <br />
              together
            </h2>

            <div className="cta-sub">
              <span className="location">Based in Germany</span>
              <div className="cta-social" aria-hidden="true">
                {/* Inline SVG icons — replace hrefs with your real links */}
                <a href="#" aria-label="Behance" className="social-link">
                  <svg className="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M2 6h6v12H2zM11 6h8v2h-6v3h5v2h-5v4h6v2h-8z"></path></svg>
                </a>
                <a href="#" aria-label="LinkedIn" className="social-link">
                  <svg className="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M4 3a2 2 0 11.001 4.001A2 2 0 014 3zm.5 5H2v14h4V8h-1.5zM9 8h3.6v1.7h.1c.5-.9 2-1.8 3.9-1.8 4.2 0 5 2.8 5 6.3V22h-4v-6.2c0-1.5-.1-3.4-2.2-3.4-2.2 0-2.5 1.7-2.5 3.3V22H9V8z"></path></svg>
                </a>
                <a href="#" aria-label="Dribbble" className="social-link">
                  <svg className="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 100 20 10 10 0 000-20z"></path></svg>
                </a>
                <a href="#" aria-label="GitHub" className="social-link">
                  <svg className="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C7.6 2 4 5.6 4 10c0 3.5 2.3 6.5 5.5 7.6.4.1.5-.2.5-.4v-1.6c-2.2.5-2.6-1-2.6-1-.4-1-1-1.3-1-1.3-.8-.5 0-.5 0-.5 1 .1 1.6 1 1.6 1 .8 1.4 2.2 1 2.8.7.1-.5.3-1 .6-1.3-1.8-.2-3.7-.9-3.7-4 0-.9.3-1.6.8-2.3-.1-.2-.4-1.2.1-2.5 0 0 .7-.2 2.4.8.7-.2 1.5-.3 2.3-.3s1.6.1 2.3.3c1.7-1 2.4-.8 2.4-.8.5 1.3.2 2.3.1 2.5.5.7.8 1.4.8 2.3 0 3.1-1.9 3.8-3.7 4 .3.3.6.9.6 1.9v2.8c0 .2.1.5.6.4C17.7 16.5 20 13.5 20 10c0-4.4-3.6-8-8-8z"></path></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="cards">
            <div className="card">
              <small>Looking for a hectic designer?</small>
              <div className="accent">hello@henry.com</div>
            </div>

            <div className="card">
              <small>Want a more in-depth look at my history?</small>
              <div className="accent">+598 6879 9874</div>
            </div>
          </div>

          <div className="spacer" aria-hidden="true"></div>
        </div>

        <div className="big-name">MARK HENRY</div>

        <hr className="foot-sep" />

        <div className="footer-bottom">
          <div className="copyright">©2023 Mark Henry, All Rights Reserved</div>
          <a className="back-top" href="#top">Back to Top <span className="arrow">↑</span></a>
        </div>

        {/* optional: show the screenshot for reference (remove if not needed) */}
        <img src={screenshotUrl} alt="reference" style={{display: "none"}} />
      </div>
    </footer>
  );
}
