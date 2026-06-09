import {
    FaLaptopCode,
    FaCloud,
    FaDatabase,
    FaRobot,
    FaChartLine,
    FaTools,
} from "react-icons/fa";

import "./Services.css";

function Services() {
    const services = [
        {
            title: "Application Development",
            description:
                "Custom web and mobile applications built for modern businesses.",
            icon: <FaLaptopCode />,
        },
        {
            title: "Cloud Solutions",
            description:
                "Scalable cloud infrastructure and migration services.",
            icon: <FaCloud />,
        },
        {
            title: "Data Engineering",
            description:
                "Transform business data into actionable insights.",
            icon: <FaDatabase />,
        },
        {
            title: "AI & Automation",
            description:
                "Intelligent automation solutions for operational efficiency.",
            icon: <FaRobot />,
        },
        {
            title: "IT Consulting",
            description:
                "Strategic technology guidance and digital transformation.",
            icon: <FaChartLine />,
        },
        {
            title: "Support & Maintenance",
            description:
                "Reliable support services for critical business systems.",
            icon: <FaTools />,
        },
    ];

    return (
        <section className="services-section">
            <div className="bg-orbs"></div>

            <div className="custom-container">

                <div className="section-header">
                    <h2 className="services-title">Our Services</h2>
                    <p className="services-subtitle">
                        Delivering innovative technology solutions that help businesses grow and succeed.
                    </p>
                </div>

                <div className="row g-4">
                    {services.map((service, index) => (
                        <div
                            className="col-md-6 col-lg-4 float-card"
                            key={index}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="service-card">
                                <div className="service-icon">
                                    {service.icon}
                                </div>

                                <h5>{service.title}</h5>
                                <p>{service.description}</p>

                                <span className="card-glow"></span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Services;