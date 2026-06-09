import "./Careers.css";
import useScrollReveal from "../../hooks/useScrollReveal";
import PageBanner from "../../components/common/PageBanner/PageBanner";

function Careers() {
    useScrollReveal();
    return (
        <>
            {/* HERO */}
            <PageBanner
                title="Careers"
            />

            {/* INTRO SECTION (ENHANCED) */}
            <section className="careers-intro section-padding intro-modern reveal reveal-left">
                <div className="custom-container text-center">

                    <h2 className="career-heading">
                        <span className="career-part-1">Explore</span>{" "}
                        <span className="career-part-2">a Career</span>{" "}
                        <span className="career-part-3">At IT Services</span>
                    </h2>

                    <p className="section-text">
                        At GFM IT Services, we are constantly dedicated to addressing web-related
                        client concerns and building a strong development team. We focus on training,
                        collaboration, and innovation to create a skilled workforce in mobile apps,
                        web development, and digital solutions.
                    </p>

                </div>
            </section>

            {/* WHY JOIN US (ENHANCED) */}
            <section className="why-join section-padding why-modern">
                <div className="custom-container">

                    <div className="text-center mb-5">
                        <h2 className="section-title">
                            Why Join Us
                        </h2>
                    </div>

                    <div className="row g-4">

                        <div className="col-md-6 col-lg-3">
                            <div className="career-card reveal reveal-up delay-1">
                                <h4>Innovation</h4>
                                <p>Work on modern technologies and real-world projects.</p>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="career-card reveal reveal-up delay-2">
                                <h4>Learning</h4>
                                <p>Continuous training and skill development opportunities.</p>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="career-card reveal reveal-up delay-3">
                                <h4>Teamwork</h4>
                                <p>Collaborative environment focused on growth.</p>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="career-card reveal reveal-up delay-4">
                                <h4>Growth</h4>
                                <p>Career advancement and long-term opportunities.</p>
                            </div>
                        </div>

                    </div>

                </div>
            </section>

            {/* OPENINGS (UNCHANGED OLD STYLE) */}
            <section className="openings section-padding">
                <div className="custom-container">

                    <div className="text-center mb-5">
                        <h2 className="section-title">
                            Current Openings
                        </h2>
                    </div>

                    <div className="row g-4">

                        {/* 1 */}
                        <div className="col-md-6 col-lg-4">
                            <div className="job-card reveal reveal-left">
                                <h4>App Developer</h4>
                                <p><b>Qualification:</b> BCA/MCA/B.Tech</p>
                                <p><b>Location:</b> Bangalore</p>
                                <p><b>Experience:</b> 0–1 Years</p>

                                <a href="https://docs.google.com/forms/d/1L-LAXIIcVytr3sdsOMx0sSFwcSgziogx-m9sONiJ_rw/viewform?edit_requested=true"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="apply-btn">
                                    Apply Now
                                </a>
                            </div>
                        </div>

                        {/* 2 */}
                        <div className="col-md-6 col-lg-4">
                            <div className="job-card reveal reveal-up">
                                <h4>React JS Developer</h4>
                                <p><b>Qualification:</b> BCA/MCA/B.Tech</p>
                                <p><b>Location:</b> Bangalore</p>
                                <p><b>Experience:</b> 1–4 Years</p>

                                <a href="https://docs.google.com/forms/d/1L-LAXIIcVytr3sdsOMx0sSFwcSgziogx-m9sONiJ_rw/viewform?edit_requested=true"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="apply-btn">
                                    Apply Now
                                </a>
                            </div>
                        </div>

                        {/* 3 */}
                        <div className="col-md-6 col-lg-4">
                            <div className="job-card reveal reveal-right">
                                <h4>Content Writer</h4>
                                <p><b>Qualification:</b> BCA/MCA/B.Tech</p>
                                <p><b>Location:</b> Bangalore</p>
                                <p><b>Experience:</b> 0–1 Years</p>

                                <a href="https://docs.google.com/forms/d/1L-LAXIIcVytr3sdsOMx0sSFwcSgziogx-m9sONiJ_rw/viewform?edit_requested=true"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="apply-btn">
                                    Apply Now
                                </a>
                            </div>
                        </div>

                        {/* 4 */}
                        <div className="col-md-6 col-lg-4">
                            <div className="job-card reveal reveal-left">
                                <h4>Java Developer</h4>
                                <p><b>Qualification:</b> BCA/MCA/B.Tech</p>
                                <p><b>Location:</b> Bangalore</p>
                                <p><b>Experience:</b> 1–4 Years</p>

                                <a href="https://docs.google.com/forms/d/1L-LAXIIcVytr3sdsOMx0sSFwcSgziogx-m9sONiJ_rw/viewform?edit_requested=true"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="apply-btn">
                                    Apply Now
                                </a>
                            </div>
                        </div>

                        {/* 5 */}
                        <div className="col-md-6 col-lg-4">
                            <div className="job-card reveal reveal-up">
                                <h4>ServiceNow Developer</h4>
                                <p><b>Qualification:</b> BCA/MCA/B.Tech</p>
                                <p><b>Location:</b> Bangalore</p>
                                <p><b>Experience:</b> 1–10 Years</p>

                                <a href="https://docs.google.com/forms/d/1L-LAXIIcVytr3sdsOMx0sSFwcSgziogx-m9sONiJ_rw/viewform?edit_requested=true"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="apply-btn">
                                    Apply Now
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
}

export default Careers;