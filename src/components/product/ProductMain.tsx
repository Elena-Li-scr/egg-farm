import "./productMain.css";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

export default function ProductMain() {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    const active =
        pathname.includes("/products/egg") ? "egg" :
            pathname.includes("/products/food") ? "food" :
                "all";

    return (
        <div className="product-main">
            <div className="product-main-menu-container">
                <button
                    className={active === "all" ? "product-menu-active" : "product-menu-button"}
                    onClick={() => navigate("/products/all")}
                >
                    전체
                </button>

                <button
                    className={active === "egg" ? "product-menu-active" : "product-menu-button"}
                    onClick={() => navigate("/products/egg")}
                >
                    계란
                </button>

                <button
                    className={active === "food" ? "product-menu-active" : "product-menu-button"}
                    onClick={() => navigate("/products/food")}
                >
                    간편식
                </button>
            </div>

            <div className="product-main-content-container">
                <Outlet />
            </div>
        </div>
    );
}
