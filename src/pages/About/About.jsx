import aboutImage from "../../assets/images/about-page.jpg";
import "./About.css";
import useScrollReveal from "../../hooks/useScrollReveal";
import PageBanner from "../../components/common/PageBanner/PageBanner";

function About() {
    useScrollReveal();

    return (
        <>
            <PageBanner title="About Us" />

            {/* EFFICIENCY SECTION */}
            <section className="efficiency-section section-padding text-center">
                <div className="custom-container">
                    <h2 className="section-title">
                        We Improve Your Business Efficiency
                    </h2>

                    <p className="section-text">
                        Solving digital problems requires leaders from foundations,
                        businesses, nonprofits, and governments to reimagine systems
                        and relationships that shape our world. We strive for a deep
                        understanding of how to create digital transformation.
                    </p>
                </div>
            </section>

            {/* ABOUT SECTION - LIVE MOTION */}
            <section className="about-section section-padding">
                <div className="custom-container">

                    <div className="row align-items-center g-5">

                        {/* IMAGE */}
                        <div className="col-lg-6 motion-left">
                            <div className="motion-box">
                                <img src={aboutImage} className="about-img" />
                            </div>
                        </div>

                        {/* TEXT */}
                        <div className="col-lg-6 motion-right">
                            <div className="motion-box text-content">

                                <h2>Our Company Details</h2>

                                <p>
                                    At GFM, we are a team of passionate IT professionals dedicated to
                                    delivering innovative technology solutions that drive business success.
                                </p>

                                <p>
                                    With expertise in IT services and consulting, we help organizations
                                    navigate the digital landscape with confidence.
                                </p>

                                <p>
                                    We provide cloud solutions, cybersecurity, managed IT services,
                                    and software development tailored to business needs.
                                </p>

                            </div>
                        </div>

                    </div>

                </div>
            </section>

            {/* INSIGHT SECTION (unchanged structure) */}
            <section className="insight-section section-padding">
                <div className="custom-container">
                    <div className="text-center mb-5">
                        <h2 className="section-title">Insight</h2>
                    </div>

                    <div className="row align-items-center g-5">

                        <div className="col-lg-6">
                            <div className="insight-content">

                                <div className="insight-item">
                                    <h4>Digital Transformation</h4>
                                    <p>
                                        We help organizations modernize their operations.
                                    </p>
                                </div>

                                <div className="insight-item">
                                    <h4>Technology Consulting</h4>
                                    <p>
                                        Strategic guidance for long-term business growth.
                                    </p>
                                </div>

                                <div className="insight-item">
                                    <h4>Operational Efficiency</h4>
                                    <p>
                                        Automating processes to improve productivity.
                                    </p>
                                </div>

                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="insight-highlight">
                                <span className="insight-badge">Business Growth</span>

                                <h3>Empowering Businesses Through Technology</h3>

                                <p>
                                    At GFM, we combine expertise with innovation to help businesses grow.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}

export default About;