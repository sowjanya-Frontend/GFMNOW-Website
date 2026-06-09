import foodMarketImage from "../../../assets/images/food-market.jpg";
import "./FoodMarketBusiness.css";
import PageBanner from "../../../components/common/PageBanner/PageBanner";

function FoodMarketBusiness() {
    return (
        <>

            {/* Banner */}
            <PageBanner
                title="Food Market Business"
            />

            {/* Introduction */}
            <section className="food-market-section section-padding">
                <div className="custom-container">

                    <div className="row align-items-center g-5">

                        <div className="col-lg-6">
                            <img
                                src={foodMarketImage}
                                alt="Food Market Business"
                                className="food-market-img"
                            />
                        </div>

                        <div className="col-lg-6">

                            <h2>Food Market Business</h2>

                            <p>
                                Food Market Business is a digital platform designed to connect
                                customers, restaurants, food vendors, and delivery partners
                                through a seamless online ecosystem.
                            </p>

                            <p>
                                The solution enables businesses to manage orders, deliveries,
                                payments, customer engagement, and business analytics from
                                a centralized platform.
                            </p>

                        </div>

                    </div>

                </div>
            </section>

            {/* Features */}
            <section className="features-section section-padding">
                <div className="custom-container">

                    <div className="text-center mb-5">
                        <h2 className="section-title">
                            Key Features
                        </h2>
                    </div>

                    <div className="row g-4">

                        <div className="col-md-6">
                            <div className="feature-item">
                                <h4>Online Ordering</h4>
                                <p>
                                    Easy ordering system for customers with secure payments.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="feature-item">
                                <h4>Vendor Management</h4>
                                <p>
                                    Manage restaurants, menus, inventory and pricing.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="feature-item">
                                <h4>Delivery Tracking</h4>
                                <p>
                                    Real-time order and delivery tracking capabilities.
                                </p>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="feature-item">
                                <h4>Business Analytics</h4>
                                <p>
                                    Gain insights into sales, customers and performance.
                                </p>
                            </div>
                        </div>

                    </div>

                </div>
            </section>
        </>
    );
}

export default FoodMarketBusiness;