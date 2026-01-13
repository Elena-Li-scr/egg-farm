import "./allProducts.css"
import "./productMain.css"
import ProductButton from "./ProductButton";
import ProductsItem from "./ProductsItem";
import LittleEgg from "../shared/LittleEgg";
import { allBest, allFood, allEggs } from "../../temporary/var";
import { useNavigate } from "react-router-dom";




export default function AllProducts() {
    const navigate = useNavigate();

    const handleNavigateFood = () => {
        navigate("/products/food");
    }
    const handleNavigateEgg = () => {
        navigate("/products/egg");
    }
    return (
        <div className="all-products">
            {/* allBest */}
            <div>
                <div className="products-title-container">
                    <LittleEgg color="gold" />
                    <h3 className="products-title">이달의  Best 제품</h3>
                </div>
                <p className="food-products-description"><span style={{ color: "#5CB538" }}>EGG FARM</span> 이 고객님께 추천하는 이달의 제품 입니다.</p>
            </div>
            <div className="prod-items-container">
                {allBest.map((item, index) => (
                    <ProductsItem key={index} img={item.img} name={item.name} text={item.text} nonAntibiotic={item.nonAntibiotic} haccp={item.haccp} animalWel={item.animalWel} popular={item.popular} number1={item.number1} />
                ))}
            </div>

            {/* egg */}
            <div className="products-title-container">
                <LittleEgg color="green" />
                <h3 className="products-title">계란</h3>
            </div>
            <div className="prod-all-small">
                <div className="prod-items-container">
                    {allEggs.slice(0, 6).map((item, index) => (
                        <ProductsItem key={index} img={item.img} name={item.name} text={item.text} nonAntibiotic={item.nonAntibiotic} haccp={item.haccp} animalWel={item.animalWel} popular={item.popular} number1={item.number1} />
                    ))}
                </div>
            </div>
            <div className="prod-all-big">
                <div className="prod-items-container">
                    {allEggs.map((item, index) => (
                        <ProductsItem key={index} img={item.img} name={item.name} text={item.text} nonAntibiotic={item.nonAntibiotic} haccp={item.haccp} animalWel={item.animalWel} popular={item.popular} number1={item.number1} />
                    ))}
                </div>
            </div>
            <p className="see-all-text">고객님을 위한 다양한 상품을 보고싶으시다면?</p>
            <ProductButton onClick={handleNavigateEgg} />

            {/* food */}
            <div className="products-title-container">
                <LittleEgg color="orange" thumbnail={true} />
                <h3 className="products-title">간편식</h3>
            </div>
            <div className="prod-all-small">
                <div className="prod-items-container">
                    {allFood.slice(0, 6).map((item, index) => (
                        <ProductsItem key={index} img={item.img} name={item.name} text={item.text} />
                    ))}
                </div>
            </div>
            <div className="prod-all-big">
                <div className="prod-items-container">
                    {allFood.map((item, index) => (
                        <ProductsItem key={index} img={item.img} name={item.name} text={item.text} />
                    ))}
                </div>
            </div>
            <p className="see-all-text">고객님을 위한 다양한 상품을 보고싶으시다면?</p>
            <ProductButton onClick={handleNavigateFood} />
        </div>
    );
}   