import "./logo.css";
export default function Logo({ white = false }: { white?: boolean }) {
    return (
        <img className="logo" src={white ? "/assets/image/product/logo-white.png" : "/assets/image/logo.png"} alt="logo" />
    )
}