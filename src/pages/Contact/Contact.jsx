import "./Contact.css";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import PageBanner from "../../components/common/PageBanner/PageBanner";

function Contact() {
    return (
        <>
            {/* HERO */}
            <PageBanner
                title="Contact Us"
            />

            {/* INFO CARDS */}
            <section className="contact-info-section section-padding">
                <div className="custom-container">
                    <div className="row g-4">

                        {/* VISIT US */}
                        <div className="col-md-4">
                            <div className="info-card">

                                <h5>
                                    <FaMapMarkerAlt /> Visit Us
                                </h5>

                                <p>
                                    19-4-8/D6, KVS Building,<br />
                                    Air Bypass Road, Beside Passport Office<br />
                                    <strong>Tirupati – 517501</strong><br />
                                    Andhra Pradesh, India
                                </p>

                            </div>
                        </div>

                        {/* CALL */}
                        <div className="col-md-4">
                            <div className="info-card">

                                <h5>
                                    <FaPhoneAlt /> Call Us
                                </h5>

                                <p>
                                    +91 87722 25675
                                </p>

                            </div>
                        </div>

                        {/* EMAIL */}
                        <div className="col-md-4">
                            <div className="info-card">

                                <h5>
                                    <FaEnvelope /> Email Us
                                </h5>

                                <p>
                                    Info@gfmnow.in
                                </p>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* CONTACT SECTION */}
            <section className="section-padding contact-main">
                <div className="custom-container">
                    <div className="row g-5">

                        {/* LEFT TEXT */}
                        <div className="col-lg-5">
                            <div className="contact-text">
                                <h2>Get in Touch</h2>
                                <p>
                                    We are here to help you with your business needs.
                                    Contact us and our team will respond as soon as possible.
                                </p>
                            </div>
                        </div>

                        {/* FORM */}
                        <div className="col-lg-7">
                            <form className="contact-form">

                                <input type="text" placeholder="Your Name" />
                                <input type="email" placeholder="Your Email" />
                                <input type="text" placeholder="Subject" />
                                <textarea rows="5" placeholder="Your Message"></textarea>

                                <button type="submit">
                                    Send Message
                                </button>

                            </form>
                        </div>

                    </div>
                </div>
            </section>

            {/* MAP */}
            <section className="map-section">
                <iframe
                    title="GFM Location"
                    src="https://www.google.com/maps?q=KVS+Building,+Air+Bypass+Road,+Beside+Passport+Office+Tirupati+517501,+Andhra+Pradesh,+India&output=embed"
                    width="100%"
                    height="400"
                    loading="lazy"
                ></iframe>
            </section>
        </>
    );
}

export default Contact;