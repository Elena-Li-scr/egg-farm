import "./eggTitle.css"
export default function EggTitle({ color, big }: { color: string, big?: boolean }) {
    return (
        <div className="egg-title">
            <img src={color === "green" ? "/assets/image/egg-green.png" : color === "brown" ? "/assets/image/egg-brown.png" : color === "brown2" ? "/assets/image/egg-brown2.png" : color === "brown3" ? "/assets/image/egg-brown3.png" : "/assets/image/light-green-egg.png"} alt="egg-img" className={big ? "egg-img-big" : "egg-img"} />
            <img src={color === "green" ? "/assets/image/green-ellipse-s.png" : color === "brown" ? "/assets/image/brown-ellipse-s.png" : color === "brown2" ? "/assets/image/brown2-ellipse-s.png" : color === "brown3" ? "/assets/image/brown3-ellipse-s.png" : "/assets/image/light-green-ellipse.png"} alt="ellipse-img" className={big ? "ellipse-img-big" : "ellipse-img"} />
        </div>
    )
}