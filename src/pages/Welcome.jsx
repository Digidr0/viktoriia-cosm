import { Button, Divider, Space } from "antd";
import { useEffect, useState } from "react";
import Service from "../components/Service";
import LpgFeature from "../components/LpgFeature";
import ContentImage from "../components/ContentImage";
import "./welcome.css";
import portraitImg from "/Portrait-3_bg.jpg";
import data from "../data/services.json";

const WIDE_LAYOUT_QUERY = "(min-width: 701px)";

function useWideLayout() {
  const [isWide, setIsWide] = useState(
    () => typeof window === "undefined" || window.matchMedia(WIDE_LAYOUT_QUERY).matches
  );

  useEffect(() => {
    const media = window.matchMedia(WIDE_LAYOUT_QUERY);
    const update = () => setIsWide(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return isWide;
}

function Welcome(props) {
  const isWide = useWideLayout();

  return (
    <div className="Welcome Page">
      <div className="greeting">
        <div className="greeting-text">
          <h3>Здравствуйте, я</h3>
          <h1>Виктория</h1>
          <p>
            ваш косметолог. Добро пожаловать на мой личный сайт. Здесь вы можете
            узнать цены на процедуры и записаться на приём.
          </p>
          <Button
            type="primary"
            onClick={() => window.open("https://t.me/V_kosmy")}
          >
            Записаться прямо сейчас
          </Button>
        </div>
        <ContentImage
          className="portrait-media"
          imageClassName="portrait"
          src={portraitImg}
          alt="Косметолог Виктория"
          width={512}
          height={512}
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <Divider
        style={{
          marginTop: "1em",
          fontSize: "1.5em",
          position: "relative",
          color: "var(--bg-color)",
        }}
      >
        <div className="spacer layer1"></div>
        Процедуры
      </Divider>

      <Space
        direction={isWide ? "horizontal" : "vertical"}
        className="service-containers"
      >
        <LpgFeature />
        {data.map((service, i) => {
          return (
            <Service
              src={import.meta.env.BASE_URL + 'services/' + service.src}
              descripion={service.descripion}
              text={service.text}
              anchor={service.anchor}
              key={i}
            ></Service>
          );
        })}
      </Space>
    </div>
  );
}
export default Welcome;
