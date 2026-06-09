import "./PageBanner.css";

function PageBanner({ title, subtitle }) {
    return (
        <section className="page-banner">
            <div className="custom-container">

                <h1 className="banner-title">
                    {title}
                </h1>

                {subtitle && (
                    <p className="banner-subtitle">
                        {subtitle}
                    </p>
                )}

            </div>
        </section>
    );
}

export default PageBanner;