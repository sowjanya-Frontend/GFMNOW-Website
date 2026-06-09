import { Link } from "react-router-dom";
import aboutImage from "../../../assets/images/about.jpg";
import "./About.css";

function About() {
    const features = [
        "Application Development",
        "Cloud Solutions",
        "Enterprise Services",
        "Digital Transformation",
    ];

    return (
        <section className="about-section">
            <div className="custom-container">

                <div className="section-header">
                    <h2 className="section-title">About Us</h2>
                </div>

                <div className="about-top">

                    <h3 className="about-subtitle">
                        <span className="title-highlight"></span>
                        Delivering Digital Innovation & Business Transformation
                    </h3>

                    <p className="about-text">
                        GFM is a technology-driven IT services company focused on
                        delivering innovative digital solutions. We specialize in
                        software development, cloud computing, enterprise
                        applications, and digital transformation.
                    </p>

                    <p className="about-text">
                        Our team helps organizations modernize their technology
                        landscape through scalable, secure, and future-ready
                        solutions.
                    </p>

                </div>

                <div className="about-content">

                    <div className="about-image-wrapper">
                        <img
                            src={aboutImage}
                            alt="About GFM"
                            className="about-image"
                        />
                    </div>

                    <div className="about-features">

                        {features.map((item, index) => (
                            <div
                                className={`feature-card delay-${index + 1}`}
                                key={index}
                            >
                                <div className="tick-circle">✓</div>
                                <span>{item}</span>
                            </div>
                        ))}

                    </div>

                </div>

                <div className="about-btn-wrap">
                    <Link
                        to="/about"
                        className="btn btn-success about-btn"
                    >
                        Discover More
                    </Link>
                </div>

            </div>
        </section>
    );
}

export default About;