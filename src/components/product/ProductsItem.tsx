import "./productsItem.css"
interface Props {
    img: string;
    name: string;
    text: string;
    nonAntibiotic?: boolean;
    animalWel?: boolean;
    haccp?: boolean;
    popular?: boolean;
    number1?: boolean;
}

export default function ProductsItem({ img, name, text, nonAntibiotic = false, animalWel = false, haccp = false, popular = false, number1 = false }: Props) {
    return (
        <div className="products-item">
            <div className="products-item-number1">{number1 && <img src="/assets/image/product/number1.png" alt="number1" />}</div>
            {popular && <p className="products-item-popular">인기상품</p>}
            <div className="products-item-info">
                {nonAntibiotic && <img src="/assets/image/product/non-antibiotic.png" alt="non-antibiotic" />}
                {animalWel && <img src="/assets/image/product/animal-wel.png" alt="animal-welfare" />}
                {haccp && <img src="/assets/image/product/haccp.png" alt="haccp" />}
            </div>
            <div className="products-item-img-container"><img src={img} alt="item-img" className="products-item-img" /></div>
            <h3 className="products-item-name">{name}</h3>
            <p className="products-item-text">{text}</p>

        </div>
    )
}