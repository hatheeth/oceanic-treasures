import Header from "@/app/components/layout/Header";
import Hero from "../components/home/Hero";
import CategoryLinks from "../components/home/CategoryLinks";
import ProductGrid from "../components/home/ProductGrid";
import EditorialFeature from "../components/home/EditorialFeature";
import ValueProps from "../components/home/ValueProps";
import Newsletter from "../components/home/Newsletter";
import Footer from "../components/layout/Footer";

export default function HomePage() {
    return (

        <main>
            <Header />
            <Hero />
            <CategoryLinks/>
            <ProductGrid/>
            <EditorialFeature/>
            <ValueProps/>
            <Newsletter/>
            <Footer/>
        </main>

    );
}