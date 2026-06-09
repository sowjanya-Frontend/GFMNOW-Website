import {
    FaCode,
    FaServer,
    FaHeadset,
    FaBullhorn,
    FaCloud,
    FaUsers,
    FaPalette,
    FaRobot,
} from "react-icons/fa";

import "./Services.css";
import useScrollReveal from "../../hooks/useScrollReveal";
import { useEffect, useState } from "react";
import PageBanner from "../../components/common/PageBanner/PageBanner";

function Services() {
    useScrollReveal();

    const [active, setActive] = useState(0);

    const services = [
        {
            icon: <FaCode />,
            title: "Software / Website Development",
            tag: "Development",
            desc: "Custom websites, portals, ERP, CRM and scalable applications.",
            points: [
                "Static & Dynamic Websites",
                "E-Commerce Platforms",
                "Custom Web Applications",
                "API Integration",
            ],
        },
        {
            icon: <FaServer />,
            title: "IT Infrastructure Management",
            tag: "Infrastructure",
            desc: "End-to-end IT infrastructure planning and management.",
            points: [
                "Server Management",
                "Network Administration",
                "Cloud Infrastructure",
                "Security & Monitoring",
            ],
        },
        {
            icon: <FaHeadset />,
            title: "Helpdesk & Application Support",
            tag: "Support",
            desc: "24/7 support ensuring smooth business operations.",
            points: [
                "Incident Management",
                "Ticket Resolution",
                "Application Support",
                "User Assistance",
            ],
        },
        {
            icon: <FaBullhorn />,
            title: "Digital Marketing",
            tag: "Marketing",
            desc: "Boost visibility and brand presence online.",
            points: [
                "SEO Optimization",
                "Social Media Marketing",
                "Paid Ads",
                "Brand Strategy",
            ],
        },
        {
            icon: <FaCloud />,
            title: "Cloud Consulting & Migration",
            tag: "Cloud",
            desc: "Secure and scalable cloud transformation services.",
            points: [
                "AWS / Azure Migration",
                "Cloud Architecture",
                "Cost Optimization",
                "Hybrid Cloud Setup",
            ],
        },
        {
            icon: <FaUsers />,
            title: "Manpower Resources",
            tag: "Staffing",
            desc: "Skilled IT professionals for your business needs.",
            points: [
                "IT Staffing",
                "Contract Resources",
                "Dedicated Teams",
                "Project-Based Hiring",
            ],
        },
        {
            icon: <FaPalette />,
            title: "UI / UX Design",
            tag: "Design",
            desc: "User-friendly and modern digital experiences.",
            points: [
                "Wireframing",
                "Prototyping",
                "Mobile UI Design",
                "User Research",
            ],
        },
        {
            icon: <FaRobot />,
            title: "AI / ML Solutions",
            tag: "AI",
            desc: "Intelligent automation and data-driven systems.",
            points: [
                "Predictive Analytics",
                "Machine Learning Models",
                "Automation Tools",
                "AI Assistants",
            ],
        },
    ];

    /* AUTO ROTATION (LIVE SYSTEM FEEL) */
    useEffect(() => {
        const interval = setInterval(() => {
            setActive((prev) => (prev + 1) % services.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    const activeService = services[active];

    return (
        <>
            <PageBanner title="Services" />

            {/* GRID */}
            <section className="services-grid section-padding">
                <div className="custom-container">

                    <div className="services-grid-layout">

                        {services.map((item, index) => (
                            <div
                                key={index}
                                className={`service-card float-card float-${index % 4}`}
                            >
                                <div className="icon-box">{item.icon}</div>

                                <div>
                                    <h4>{item.title}</h4>
                                    <p>{item.desc}</p>
                                </div>
                            </div>
                        ))}

                    </div>

                </div>
            </section>

            {/* LIVE DETAIL FEED (BOTTOM SYSTEM) */}
            <section className="services-live section-padding">

                <div className="custom-container">

                    <div className={`service-row ${active % 2 === 0 ? "" : "reverse"} live-animate`}>

                        {/* TEXT SIDE */}
                        <div className="service-content">

                            <span className="tag">{activeService.tag}</span>

                            <h2 key={active}>{activeService.title}</h2>

                            <p>{activeService.desc}</p>

                            <div className="points">
                                {activeService.points.map((p, i) => (
                                    <div key={i}>✔ {p}</div>
                                ))}
                            </div>

                        </div>

                        {/* ICON SIDE */}
                        <div className="service-visual">
                            <div className="big-icon">
                                {activeService.icon}
                            </div>
                        </div>

                    </div>

                </div>

            </section>
        </>
    );
}

export default Services;