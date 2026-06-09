import { Link } from "react-router-dom";
import foodMarketImg from "../../assets/images/food-market.jpg";
import rideWithWawaImg from "../../assets/images/ride-with-wawa.jpg";
import PageBanner from "../../components/common/PageBanner/PageBanner";

import "./Products.css";

function Products() {
    const products = [
        {
            title: "Food Market Business",
            image: foodMarketImg,
            description:
                "Innovative digital solutions designed to support food market operations and business growth.",
            link: "/products/food-market-business",
        },
        {
            title: "Ride With Wawa",
            image: rideWithWawaImg,
            description:
                "A smart mobility platform focused on convenient and efficient transportation services.",
            link: "/products/ride-with-wawa",
        },
    ];

    return (
        <>
            {/* Banner */}
            <PageBanner
                title="Products"
            />


            {/* Products */}
            <section className="products-section section-padding">
                <div className="custom-container">

                    <div className="row g-5">

                        {products.map((product, index) => (
                            <div className="col-lg-6" key={index}>

                                <div className="product-item">

                                    <div className="product-image">
                                        <img
                                            src={product.image}
                                            alt={product.title}
                                        />
                                    </div>

                                    <div className="product-content">

                                        <h3>{product.title}</h3>

                                        <p>{product.description}</p>

                                        <Link
                                            to={product.link}
                                            className="product-btn"
                                        >
                                            View More
                                        </Link>

                                    </div>

                                </div>

                            </div>
                        ))}

                    </div>

                </div>
            </section>


        </>
    );
}

export default Products;