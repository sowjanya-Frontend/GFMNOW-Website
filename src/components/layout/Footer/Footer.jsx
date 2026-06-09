import { Link } from "react-router-dom";
import { FaLinkedin } from "react-icons/fa";
import "./Footer.css";

function Footer() {
    return (
        <>

            <footer className="footer">

                <div className="custom-container">

                    <div className="row g-4">

                        {/* Column 1 - Logo */}
                        <div className="col-md-4">
                            <img src="/logo.png" alt="GFM Logo" className="footer-logo" />

                            <p className="footer-text">
                                Innovative IT solutions delivering digital transformation for businesses.
                            </p>

                            <a
                                href="https://www.linkedin.com/company/gfmnow/?originalSubdomain=in"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="footer-linkedin"
                            >
                                <FaLinkedin />
                            </a>
                        </div>

                        {/* Column 2 - Quick Links */}
                        <div className="col-md-4">
                            <h5>Quick Links</h5>

                            <ul className="footer-links">
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/about">About Us</Link></li>
                                <li><Link to="/services">Services</Link></li>
                                <li><Link to="/products">Products</Link></li>
                                <li><Link to="/careers">Careers</Link></li>
                                <li><Link to="/contact">Contact</Link></li>
                            </ul>
                        </div>

                        {/* Column 3 - Address */}
                        <div className="col-md-4">
                            <h5>Address</h5>

                            <p className="footer-text">
                                19-4-8/D6, KVS Building,<br />
                                Air Bypass Road, Beside Passport Office<br />
                                Tirupati – 517501, Andhra Pradesh, India
                            </p>

                            <p className="footer-text">
                                +91 87722 25675<br />
                                Info@gfmnow.in
                            </p>
                        </div>


                    </div>

                    {/* Bottom */}
                    <div className="footer-bottom">
                        <p>
                            © 2026 GFMNOW (A Brand of Acuvera Platforms Private Limited). All rights reserved.
                        </p>
                    </div>

                </div>

            </footer>
        </>
    );
}

export default Footer;