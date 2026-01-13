import "./productButton.css"

export default function ProductButton({ onClick }: { onClick: () => void }) {
    return (
        <div className="product-button-container" >
            <button className="product-button" type="button" onClick={onClick}> 더 많은 제품 보러가기</button>
        </div>
    );
}