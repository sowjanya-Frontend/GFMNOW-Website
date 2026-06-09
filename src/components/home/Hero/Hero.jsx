import "./Hero.css";

function Hero() {
    return (
        <section className="hero-section">
            <div className="container hero-content">

                <div className="hero-text">

                    <h1 className="hero-heading">
                        {"Digital Solutions for a Smarter Future".split("").map((char, index) => (
                            <span
                                key={index}
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                {char === " " ? "\u00A0" : char}
                            </span>
                        ))}
                    </h1>
                    <p className="hero-desc">
                        We help businesses transform through innovative software
                        development, cloud solutions, and digital engineering services.
                    </p>

                    <div className="hero-buttons">
                        <a href="/services" className="btn btn-primary">
                            Our Services
                        </a>

                        <a href="/contact" className="btn btn-outline-light">
                            Contact Us
                        </a>
                    </div>

                </div>

            </div>
        </section>
    );
}

export default Hero;