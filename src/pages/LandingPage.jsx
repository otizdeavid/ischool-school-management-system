


import Navbar from "../component/landing/Navbar";
import Hero from "../component/landing/Hero";
import About from "../component/landing/About";
import Features from "../component/landing/Features";
import HowItWorks from "../component/landing/HowitWorks";
import Contact from "../component/landing/Contact";
import Footer from "../component/landing/Footer";

function LandingPage() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <About />
                <Features />
                <HowItWorks />
                <Contact />
                <Footer />
            </main>
        </>
    );
}

export default LandingPage;
