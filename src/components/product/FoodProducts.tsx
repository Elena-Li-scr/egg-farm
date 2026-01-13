import "./foodProducts.css"
import LittleEgg from "../shared/LittleEgg";
import ProductsItem from "./ProductsItem";

import { foodBest, foodSoup, foodTonic, foodMealStew, hangoverSoup, funnyFood } from "../../temporary/var";


export default function FoodProducts() {
    return (
        <div className="food-products">
            {/* Best food */}
            <div className="products-title-container-big">
                <div className="products-title-container">
                    <div className="little-egg-big-grey"><LittleEgg color="gold" eggWhite={false} /></div>
                    <div className="little-egg-big"><LittleEgg color="gold" /></div>
                    <h3 className="products-title" style={{ fontWeight: "800" }}>이달의  Best 제품</h3>
                </div>
            </div>
            <p className="food-products-description"><span style={{ color: "#5CB538" }}>EGG FARM</span> 이 고객님께 추천하는 이달의 제품 입니다.</p>
            <div className="prod-items-container">
                {foodBest.map((item, index) => (
                    <ProductsItem key={index} img={item.img} name={item.name} text={item.text} popular={item.popular} />
                ))}
            </div>

            {/* soup food */}
            <div className="products-title-container background-yellow">
                <LittleEgg color="yellow" thumbnail={true} />
                <h3 className="products-title" >든든하게 먹는 집밥의 느낌 가정식</h3>
            </div>
            <p className="food-products-description-2">바쁜 하루, 집밥 한 끼처럼 따뜻한 간편 가정식!</p>

            <div className="prod-items-container">
                {foodSoup.map((item, index) => (
                    <ProductsItem key={index} img={item.img} name={item.name} text={item.text} popular={item.popular} />
                ))}
            </div>

            {/* meal stew */}
            <div className="gap"></div>
            <h3 className="products-sub-title">&bull;가정식(찌개)</h3>
            <div className="prod-items-container">
                {foodMealStew.map((item, index) => (
                    <ProductsItem key={index} img={item.img} name={item.name} text={item.text} popular={item.popular} />
                ))}
            </div>
            <div className="gap"></div>

            {/* tonic */}
            <div className="products-title-container background-orange">
                <LittleEgg color="orange" thumbnail={true} />
                <h3 className="products-title">기력 충전, 한 그릇 보양식</h3>
            </div>
            <p className="food-products-description-2">간편하게 챙기는 하루 한 그릇 보양식!</p>
            <div className="prod-items-container">
                {foodTonic.map((item, index) => (
                    <ProductsItem key={index} img={item.img} name={item.name} text={item.text} popular={item.popular} />
                ))}
            </div>

            {/* hangoverSoup */}

            <div className="products-title-container background-green">
                <LittleEgg color="green" thumbnail={true} />
                <h3 className="products-title">속 풀리는 한 그릇, 완벽한 해장</h3>
            </div>
            <p className="food-products-description-2">든든하게 속풀자, 간편한 해장</p>
            <div className="prod-items-container">
                {hangoverSoup.map((item, index) => (
                    <ProductsItem key={index} img={item.img} name={item.name} text={item.text} popular={item.popular} />
                ))}
            </div>

            {/* funnyFood */}
            <div className="gap"></div>
            <div className="products-title-container background-red">
                <LittleEgg color="red" thumbnail={true} />
                <h3 className="products-title">맛있는 즐거움!</h3>
            </div>
            <p className="food-products-description-2">시원한 냉면부터 요정스프까지!</p>
            <h4 className="products-sub-title">&bull;가정식</h4>
            <div className="prod-items-container">
                {funnyFood.map((item, index) => (
                    <ProductsItem key={index} img={item.img} name={item.name} text={item.text} popular={item.popular} />
                ))}
            </div>
        </div>
    );
}       