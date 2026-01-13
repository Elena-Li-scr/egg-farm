import HeaderNew from "../components/shared/HeaderNew";
import ProductHead from "../components/product/ProductHead";
import ProductMain from "../components/product/ProductMain";
import Footer from "../components/homePage/Footer";
export default function Products() {
    return (
        <div className="product">
            <HeaderNew white={true} logoWhite={true} background={true} />
            <ProductHead />
            <ProductMain />
            <Footer />
        </div>
    );
}   