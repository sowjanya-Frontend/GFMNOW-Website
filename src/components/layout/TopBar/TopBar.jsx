import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaFacebookF,
    FaLinkedinIn,
    FaInstagram,
    FaYoutube,
} from "react-icons/fa";

import "./TopBar.css";

function TopBar() {
    return (
        <div className="topbar">
            <div className="custom-container">

                <div className="topbar-left">

                    <div className="topbar-item">
                        <FaMapMarkerAlt />
                        <span>
                            19-4-8/D6, KVS Building, Air Bypass Road,
                            Beside Passport Office, Tirupati - 517501
                        </span>
                    </div>

                    <div className="topbar-item">
                        <FaPhoneAlt />
                        <a href="tel:+919642727622">
                            +91 87722 25675
                        </a>
                    </div>

                    <div className="topbar-item">
                        <FaEnvelope />
                        <a href="mailto:info@gfmnow.in">
                            info@gfmnow.in
                        </a>
                    </div>

                </div>

                <div className="topbar-social">

                    <a
                        href="/"
                        onClick={(e) => e.preventDefault()}
                        aria-label="Facebook"
                    >
                        <FaFacebookF />
                    </a>

                    <a
                        href="https://www.linkedin.com/company/gfmnow/?originalSubdomain=in"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                    >
                        <FaLinkedinIn />
                    </a>

                    <a
                        href="/"
                        onClick={(e) => e.preventDefault()}
                        aria-label="Instagram"
                    >
                        <FaInstagram />
                    </a>

                    <a
                        href="/"
                        onClick={(e) => e.preventDefault()}
                        aria-label="YouTube"
                    >
                        <FaYoutube />
                    </a>

                </div>

            </div>
        </div>
    );
}

export default TopBar;