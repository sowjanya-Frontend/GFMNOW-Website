import "./WhyChoose.css";

function WhyChoose() {
    const points = [
        "Experienced IT Professionals",
        "End-to-End Digital Solutions",
        "Cloud & Scalable Architecture",
        "Client-Centric Approach",
        "Quality & Timely Delivery",
        "Modern Technology Stack"
    ];

    return (
        <section className="why-section">
            <div className="why-bg"></div>

            <div className="custom-container text-center">

                <h2 className="section-title">Why Choose Us</h2>

                <div className="motion-stage">

                    {points.map((item, index) => (
                        <div
                            className={`motion-card card-${index + 1}`}
                            key={index}
                        >
                            <span className="dot">✔</span>
                            <span>{item}</span>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default WhyChoose;