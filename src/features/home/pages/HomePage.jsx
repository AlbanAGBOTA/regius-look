import Navbar from "../../../shared/layout/Navbar";
import Footer from "../../../shared/layout/Footer";

import Hero from "../components/Hero";
import Partners from "../components/Partners";
import NewArrivals from "../components/NewArrivals";
import Ecoture from "../components/Ecoture";

const HomePage = () => {
    return (
        <>
            <Navbar />
            <Hero />
            <Partners />
            <NewArrivals />
            <Ecoture />
            <Footer />
        </>
    );
};

export default HomePage;