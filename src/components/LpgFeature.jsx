import ContentImage from "./ContentImage";
import lpgImg from "/services/lpg.webp";
import "../pages/welcome.css";

const LPG = {
  title: "Новая процедура - LPG массаж",
  description:
    "Вакуумно-аппаратный массаж: мягко разминает тело, воздействуя на кожу, подкожные ткани и лимфу. Помогает моделировать контуры тела и лица, улучшает тонус и рельеф кожи.",
  pros: [
    "Комфортно и без инъекций — процедура не требует восстановления.",
    "Подходит для лица и тела.",
    "Ускоряет лимфодренаж и снимает отёчность.",
    "Заметный результат через несколько посещений.",
  ],
  effects: [
    "Уменьшает локальные жировые отложения и объёмы.",
    "Снижает выраженность целлюлита.",
    "Подтягивает овал лица, повышает упругость кожи.",
    "Выравнивает рельеф кожи и даёт лёгкость в теле.",
  ],
};

function LpgFeature() {
  return (
    <div className="LpgFeature component neu-drop">
      <div className="image-container neu-inner">
        <ContentImage
          src={lpgImg}
          className="lpg-media"
          imageClassName="services-photo"
          alt="LPG-массаж"
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="lpg-info">
        <div className="label-container neu-inner lpg-text-panel">
          <span className="lpg-title">{LPG.title}</span>
          <p className="lpg-text">{LPG.description}</p>
        </div>
        <div className="lpg-columns neu-inner">
          <section className="lpg-column">
            <h4 className="lpg-column-title">Плюсы</h4>
            <ul className="lpg-list">
              {LPG.pros.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="lpg-column">
            <h4 className="lpg-column-title">Эффект</h4>
            <ul className="lpg-list">
              {LPG.effects.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default LpgFeature;
