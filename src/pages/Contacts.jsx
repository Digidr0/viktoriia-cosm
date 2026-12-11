import { Divider } from "antd";
import { TelegramIcon, WhatsappIcon } from "@hugeicons/core-free-icons";
import Icon from "../components/Icon";
import "./contacts.css";

// MAX (max.ru) has no icon in @hugeicons/core-free-icons, so use a simple
// inline mark. Swap the path here if an official logo asset is added later.
function MaxIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <path d="M7 16.5V8l5 4 5-4v8.5" />
    </svg>
  );
}

// Booking contacts. Icon colours are the official brand colours:
// Telegram #24A1DE, WhatsApp #25D366, MAX #8F3FFF.
const CONTACTS = [
  {
    key: "telegram",
    label: "Telegram",
    icon: <Icon icon={TelegramIcon} />,
    href: "https://t.me/V_kosmy",
    color: "#24A1DE",
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    icon: <Icon icon={WhatsappIcon} />,
    href: "https://wa.me/79117688482",
    color: "#25D366",
  },
  {
    key: "max",
    label: "MAX",
    icon: <MaxIcon />,
    href: "https://max.ru/u/f9LHodD0cOIRyp9fiyFG8NFX-OK6VNe94mwvSs1QvN0t-bngC3A1CN7y2pg",
    color: "#8F3FFF",
  },
];

// Booking flow shown as a roadmap under the contacts.
const STEPS = [
  {
    title: "Заявка",
    text: "Вы связываетесь с косметологом в удобном для вас мессенджере и описываете интересующую процедуру или задачу.",
  },
  {
    title: "Консультация и подбор программы",
    text: "Специалист уточняет детали, подбирает подходящую программу и согласовывает с вами удобные дату и время визита.",
  },
  {
    title: "Визит",
    text: "Приём проводится в одном из центров, где ведёт работу косметолог, — место согласовывается заранее с учётом вашего удобства.",
  },
  {
    title: "Курс процедур",
    text: "Количество посещений определяется процедурой и состоянием кожи: возможен как один визит, так и курс из нескольких приёмов.",
  },
];

function Contacts() {
  return (
    <div className="Contacts Page">
      <div className="contacts-block">
        <h1 className="contacts-title">Записаться</h1>
        <p className="contacts-subtitle">
          Напишите мне в удобной социальной сети — подберём процедуру и время.
        </p>

        <div className="contacts-links">
          {CONTACTS.map((contact) => (
            <a
              className="contact-btn neu-drop"
              key={contact.key}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span
                className="contact-icon"
                style={{ color: contact.color }}
              >
                {contact.icon}
              </span>
              <span className="contact-label">{contact.label}</span>
            </a>
          ))}
        </div>
      </div>

      <Divider className="contacts-divider" />

      <section className="contacts-process neu-drop">
        <h2 className="contacts-process-title">Как проходит приём</h2>
        <ol className="contacts-roadmap">
          {STEPS.map((step) => (
            <li className="roadmap-step" key={step.title}>
              <span className="roadmap-marker" aria-hidden="true" />
              <div className="roadmap-content neu-inner">
                <h3 className="roadmap-title">{step.title}</h3>
                <p className="roadmap-text">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export default Contacts;
