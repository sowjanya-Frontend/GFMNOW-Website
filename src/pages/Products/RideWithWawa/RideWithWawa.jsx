import rideWawaImage from "../../../assets/images/ride-with-wawa.jpg";
import "./RideWithWawa.css";
import PageBanner from "../../../components/common/PageBanner/PageBanner";

function RideWithWawa() {
    return (
        <>

            {/* Banner */}
            <PageBanner
                title="Ride With Wawa"
            />

            {/* INTRO */}
            <section className="ridewawa-section section-padding">
                <div className="custom-container">

                    <div className="row align-items-center g-5">

                        <div className="col-lg-6">
                            <img
                                src={rideWawaImage}
                                alt="Ride With Wawa"
                                className="ridewawa-img"
                            />
                        </div>

                        <div className="col-lg-6">

                            <h2>Ride With Wawa</h2>

                            <p>
                                Ride With Wawa is a smart mobility platform designed to
                                connect riders and drivers through a seamless digital system.
                            </p>

                            <p>
                                It allows users to book rides instantly, track drivers in real time,
                                and enjoy safe and reliable transportation services.
                            </p>

                            <p>
                                The platform is built to improve urban mobility through
                                technology-driven solutions and user-friendly experience.
                            </p>

                        </div>

                    </div>

                </div>
            </section>

            {/* FEATURES */}
            <section className="features-section section-padding">
                <div className="custom-container">

                    <div className="text-center mb-5">
                        <h2 className="section-title">
                            Key Features
                        </h2>
                    </div>

                    <div className="row g-4">

                        <div className="col-md-6 col-lg-3">
                            <div className="feature-item">
                                <h4>Instant Booking</h4>
                                <p>
                                    Book rides quickly with just a few taps.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="feature-item">
                                <h4>Live Tracking</h4>
                                <p>
                                    Track driver location in real time.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="feature-item">
                                <h4>Secure Payments</h4>
                                <p>
                                    Multiple safe and reliable payment options.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-3">
                            <div className="feature-item">
                                <h4>Driver Verification</h4>
                                <p>
                                    Verified drivers for enhanced safety and trust.
                                </p>
                            </div>
                        </div>

                    </div>

                </div>
            </section>
        </>
    );
}

export default RideWithWawa;