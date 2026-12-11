import { Button, Divider } from "antd";
import {
  ArrowLeftOutlined,
  InstagramOutlined,
  SendOutlined,
  WhatsAppOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import "./contacts.css";

// Booking contacts. The three buttons are placeholders for real social links
// and are deliberately kept off the header menu for now.
const CONTACTS = [
  {
    key: "instagram",
    label: "Instagram",
    icon: <InstagramOutlined />,
  },
  {
    key: "telegram",
    label: "Telegram",
    icon: <SendOutlined />,
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    icon: <WhatsAppOutlined />,
  },
];

function Contacts() {
  const navigate = useNavigate();

  return (
    <div className="Contacts Page">
      <Button
        className="contacts-back"
        type="text"
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate(-1)}
      >
        Назад
      </Button>

      <div className="contacts-block">
        <h1 className="contacts-title">Записаться</h1>
        <p className="contacts-subtitle">
          Напишите мне в удобной социальной сети — подберём процедуру и время.
        </p>

        <Divider className="contacts-divider" />

        <div className="contacts-links">
          {CONTACTS.map((contact) => (
            <button
              className="contact-btn neu-drop"
              type="button"
              key={contact.key}
            >
              <span className="contact-icon">{contact.icon}</span>
              <span className="contact-label">{contact.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Contacts;