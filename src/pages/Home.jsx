import Hero from "../components/home/Hero/Hero";
import Services from "../components/home/Services/Services";
import About from "../components/home/About/About";
import WhyChoose from "../components/home/WhyChoose/WhyChoose";
import useScrollReveal from "../hooks/useScrollReveal";

function Home() {
    useScrollReveal();

    return (
        <>
            <section className="reveal reveal-left">
                <Hero />
            </section>

            <section className="reveal reveal-right">
                <About />
            </section>

            <section className="reveal reveal-up">
                <Services />
            </section>

            <section className="reveal reveal-up">
                <WhyChoose />
            </section>
        </>
    );
}

export default Home;