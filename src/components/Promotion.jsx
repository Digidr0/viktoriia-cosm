import { useEffect, useRef, useState } from "react";

// Decorative background videos are 100–280 KB each, so they are not fetched
// until the promotion card actually scrolls into view.
const VIDEO_COUNT = 5;

function PromotionVideo({ position }) {
  const videoRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = videoRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="promotion-video">
      <div className="video-shadow neu-inner"></div>
      <video
        ref={videoRef}
        src={inView ? `${import.meta.env.BASE_URL}videos/vid${position % VIDEO_COUNT}.webm` : undefined}
        preload="metadata"
        autoPlay
        loop
        muted
        playsInline
      />
    </div>
  );
}

// import vid1 from "..//assets//videos/Cereal Milk 720P.mp4"
function Promotion(props) {
  return (
    <div className="Promotion component neu-drop ">
      <div className="promotion-border">
        <PromotionVideo position={props.position} />
        <div className="promotion-photo-container neu-drop">
          <img className="promotion-photo" src={props.src} alt={props.title} loading="lazy" decoding="async" />
        </div>

        <div className="promotion-title">
          <span>{props.title}</span>
        </div>
        <div className="promotion-description">
          <span>{props.description}</span>
        </div>
        <div className="promotion-newPrice">
          <span>{props.newPrice !== null ? props.newPrice + " ₽" : null}</span>
          <span className="promotion-oldPrice line-through">
            {props.oldPrice !== null ? props.oldPrice + "₽" : null}
          </span>
        </div>
      </div>
    </div>
  );
}
export default Promotion;
