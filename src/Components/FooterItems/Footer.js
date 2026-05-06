import "./FooterStyles.css";
import FaceBook from "../../Assets/footerItem/Facebook.png";
import Twiter from "../../Assets/footerItem/Twiter.png";
import YouTube from "../../Assets/footerItem/YouTube.png";
import Location from "../../Assets/footerItem/Location_Symbol.png";
import Telephone from "../../Assets/footerItem/Telephone_Logo.png";
import Email from "../../Assets/footerItem/Email_Logo.png";
import pspTechLogo from "../../Assets/footerItem/pspTech-logo.png";
import unikTaxLogo from "../../Assets/footerItem/Shikhaa_Logo.png";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="footer">
      <div className="bottom">
        <div className="social-media-div">
          <h4>Social Media</h4>
          <div className="social-media">
            <Link
              to="https://www.facebook.com/profile.php?id=61587730470657"
              target="_blank"
              rel="noreferrer"
            >
              <img src={FaceBook} alt="facebook" height="40" width="40" />
            </Link>
            <Link to="/" target="_blank" rel="noreferrer">
              <img
                className="twiter"
                src={Twiter}
                alt="twiter"
                height="40"
                width="40"
              />
            </Link>
            <Link
              to="https://www.youtube.com/@pspmusic-florida1643"
              target="_blank"
              rel="noreferrer"
            >
              <img src={YouTube} alt="youtube" height="40" width="50" />
            </Link>
          </div>
        </div>
        <div className="useful-links">
          <h4>Useful Links</h4>
          <div className="link-menues">
            <div className="link-menu-1">
              <Link to="/">Home</Link>
              <Link to="/about">About Us</Link>
              <Link to="/portal">Portal</Link>
              <Link to="/policy">Policy</Link>
              <Link to="/appointment">Appointment</Link>
            </div>
            <div className="link-menu-2">
              <Link to="/contact">Contact Us</Link>
              <Link to="/service">Services</Link>
              <Link to="/personal">Personal Tax</Link>
              <Link to="/business">Business Tax</Link>
              <Link to="/bookkeeping">Book Keeping</Link>
            </div>
            <div className="link-menu-3">
              <Link to="/payroll">Payroll</Link>
              <Link to="/salestax">Sales & Use Tax</Link>
              <Link to="/entity">Entity Setup</Link>
              <Link to="/advisory">CFO Advisory</Link>
            </div>
          </div>
        </div>
        <div className="footer-contact-us">
          <h4>Contact Us</h4>
          <div className="contact-footer_items">
            <div className="location-address">
              <Link
                to="https://maps.app.goo.gl/7XJnxuMea8zYeKdE8"
                target="_blank"
                rel="noreferrer"
                className="location-link"
              >
                <div className="loc_address_cont">
                  <img
                    src={Location}
                    alt="location"
                    className="location-image"
                  />
                  <p className="location-address">
                    3630 NW 89th Terrace, Cooper City, FL-33024
                  </p>
                </div>
              </Link>
              <div className="telephone">
                <img
                  src={Telephone}
                  alt="telephone"
                  className="telephone-image"
                />
                <p className="telephone-number">1(786) 679 5282</p>
              </div>
              <Link
                to="mailto:shikhaonirban2026@gmail.com"
                target="_blank"
                rel="noreferrer"
              >
                <div className="email">
                  <img src={Email} alt="email" className="email-image" />
                  <p className="email-address">shikhaonirban2026@gmail.com</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <hr />

      <div className="footer-copyright">
        <div className="footer_logo">
          <img src={unikTaxLogo} alt="psptech" className="footer-brand" />
        </div>
        <div className="copyright-BACC">
          <p>© 2026 Shikhaa Inc. All rights reserved.</p>
        </div>
        <div className="copyright-note">
          <Link to="https://psptech.net/" target="_blank" rel="noreferrer">
            <p>Tech Support:</p>
            <img src={pspTechLogo} alt="psptech" height="35" width="35" />
            <p>PSP Technology Inc</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Footer;
