import "./littleEgg.css"

export default function LittleEgg({ color, eggWhite = true, thumbnail = false }: { color: string, eggWhite?: boolean, thumbnail?: boolean }) {
    return (
        <div className="little-egg-container"
            style={{
                background:
                    color === "gold"
                        ? `linear-gradient(
          137deg,
          rgba(228, 153, 70, 1) 0%,
          rgba(229, 188, 110, 1) 17%,
          rgba(235, 227, 148, 1) 32%,
          rgba(188, 141, 89, 1) 49%,
          rgba(166, 103, 34, 1) 66%,
          rgba(207, 147, 65, 1) 81%,
          rgba(225, 125, 28, 1) 91%
        )`
                        : color === "green"
                            ? "#228B22"
                            : color === "yellow" ? "#FFD859" : color === "red" ? "#CD472B" : "#FF7900",
            }}
        >
            <img src={thumbnail ? "/assets/image/product/thumb-up.png" : eggWhite ? "/assets/image/product/white-egg.png" : "/assets/image/product/grey-egg.png"} alt="white-egg" className="little-egg" />
        </div>
    );
}   