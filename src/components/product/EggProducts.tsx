import "./eggProducts.css"
import LittleEgg from "../shared/LittleEgg";
import ProductsItem from "./ProductsItem";

import { eggsBest, eggsPremium, eggsDaily, snacks } from "../../temporary/var";


export default function EggProducts() {
    return (
        <div className="egg-products">
            {/* eggsBest */}
            <div className="products-title-container-big">
                <div className="products-title-container">
                    <div className="little-egg-big-grey"><LittleEgg color="gold" eggWhite={false} /></div>
                    <div className="little-egg-big"><LittleEgg color="gold" /></div>
                    <h3 className="products-title" style={{ fontWeight: "800" }}>이달의  Best 제품</h3>
                </div>
            </div>
            <p className="egg-products-description"><span style={{ color: "#5CB538" }}>EGG FARM</span> 이 고객님께 추천하는 이달의 제품 입니다.</p>
            <div className="prod-items-container">
                {eggsBest.map((item, index) => (
                    <ProductsItem key={index} img={item.img} name={item.name} text={item.text} nonAntibiotic={item.nonAntibiotic} haccp={item.haccp} animalWel={item.animalWel} popular={item.popular} number1={item.number1} />
                ))}
            </div>
            {/* eggsPremium */}
            <div className="products-title-container background-yellow">
                <LittleEgg color="yellow" />
                <h3 className="products-title">대한민국 0.1% 프리미엄 계란</h3>
            </div>
            <p className="egg-products-description-2">자유방목, 동물복지, 자연 그대로의 최고 품질 계란</p>

            <div className="prod-items-container">
                {eggsPremium.map((item, index) => (
                    <ProductsItem key={index} img={item.img} name={item.name} text={item.text} nonAntibiotic={item.nonAntibiotic} haccp={item.haccp} animalWel={item.animalWel} popular={item.popular} number1={item.number1} />
                ))}
            </div>
            {/* eggsDaily */}
            <div className="products-title-container background-green">
                <LittleEgg color="green" />
                <h3 className="products-title">신선함과 안전함을 담은 데일리 계란</h3>
            </div>
            <p className="egg-products-description-2">HACCP 인증, 신선하고 안전한 계란</p>
            <div className="prod-items-container">
                {eggsDaily.map((item, index) => (
                    <ProductsItem key={index} img={item.img} name={item.name} text={item.text} nonAntibiotic={item.nonAntibiotic} haccp={item.haccp} animalWel={item.animalWel} popular={item.popular} number1={item.number1} />
                ))}
            </div>
            {/* snacks */}
            <div className="gap"></div>
            <div className="products-title-container background-orange">
                <LittleEgg color="orange" />
                <h3 className="products-title">든든하게 채우는 간편한 간식</h3>
            </div>
            <p className="egg-products-description-2">간편하게 챙기는 영양만점 든든한 간식</p>
            <div className="prod-items-container">
                {snacks.map((item, index) => (
                    <ProductsItem key={index} img={item.img} name={item.name} text={item.text} />
                ))}
            </div>
        </div>
    );
}       