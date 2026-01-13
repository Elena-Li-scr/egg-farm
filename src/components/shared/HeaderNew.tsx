
import { useState, useEffect } from "react";
import "./headerNew.css";
import NavigationNew from "./NavigationNew";

interface HeaderProps {
    white?: boolean;
    logoWhite?: boolean;
    barWhite?: boolean;
    background?: boolean;
}

export default function HeaderNew({ white, logoWhite, barWhite, background }: HeaderProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(window.innerWidth > 1023);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 1023) {
                setIsMenuOpen(true);
            } else {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <header className={isMenuOpen ? "main-header-new-active" : "main-header-new"}>
            {background && (
                <div className="header-background"></div>
            )}
            {!isMenuOpen && (
                <button
                    type="button"
                    onClick={() => setIsMenuOpen(true)}
                    className="menu-icon"
                >
                    {barWhite ? (
                        <img src="/assets/image/menu-bar-white.png" alt="menu-bar" />
                    ) : (
                        <img src="/assets/image/menu-bar.png" alt="menu-bar" />
                    )}
                </button>
            )}
            {logoWhite ? <img src="/assets/image/product/logo-white.png" alt="logo" className="logo-new" /> : <img src="/assets/image/product/logo-color.png" alt="logo" className="logo-new" />}
            <img src="/assets/image/product/logo-color.png" alt="logo" className="logo-small" />
            {isMenuOpen && <NavigationNew onClose={setIsMenuOpen} white={white} />}
            {isMenuOpen && (
                <div className="overlay" onClick={() => setIsMenuOpen(false)} />
            )}
            <div className={white ? "login-buttons-white" : "login-buttons"}>
                <button type="button" className="login-button"><p>로그인</p></button>
                <button type="button" className="join-button"><p>회원가입</p></button>
            </div>
        </header>
    );
}
