import { FaYoutube, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      {/* Subscribe */}
      <div className="footer-subscribe">
        <h3 className="footer-heading">SUBSCRIBE</h3>
        <p>Get surprising and impactful stories delivered to your inbox every week.</p>
        <button className="footer-btn">SUBSCRIBE</button>
      </div>

      {/* Follow Us */}
      <div className="footer-follow">
        <h3 className="footer-heading">FOLLOW US</h3>
        <div className="footer-icons">
          {/* External links must use <a> */}
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"><FaYoutube /></a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaXTwitter /></a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
         
        </div> 
      </div>

      {/* Sections */}
      <div className="footer-sections">
        <h3 className="footer-heading">SECTIONS</h3>
        <ul>
          <li><Link to="/business">Home</Link></li>
          <li><Link to="/neuropsych">About</Link></li>
          <li><Link to="/thinking">Contact</Link></li>
          <li><Link to="/faq">FAQ</Link></li>
        </ul>
      </div>

      {/* Columns */}
      <div className="footer-columns">
        <h3 className="footer-heading">COLUMNS</h3>
        <ul>
          <li><Link to="/books">Big Think Books</Link></li>
        </ul>
      </div>
      <div className="footer-right">
        copyright &copy; 2025 Chidiebere
      </div>
    </footer>
  );
}
