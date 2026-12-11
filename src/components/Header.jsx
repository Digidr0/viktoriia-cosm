import { Button, Menu, Space } from "antd";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  CircleArrowDown01Icon,
  FireIcon,
  Home01Icon,
  LeftToRightListBulletIcon,
  SentIcon,
  TelephoneIcon,
} from "@hugeicons/core-free-icons";
import Icon from "./Icon";
function Header(props) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const items = [
    {
      label: <Link to={`/welcome`}>Главная</Link>,
      key: "/welcome",
      icon: <Icon icon={Home01Icon} />,
    },
    {
      label: <Link to={`/prices`}>Прайсы</Link>,
      key: "/prices",
      icon: <Icon icon={LeftToRightListBulletIcon} />,
    },
    {
      label: <Link to={`/promotions`}>Новое</Link>,
      key: "/promotions",
      icon: <Icon icon={FireIcon} color="#ffa962" />,
    },
    {
      label: <Link to={`/contacts`}>Контакты</Link>,
      key: "/contacts",
      icon: <Icon icon={TelephoneIcon} />,
    },
    {
      label: (
        <Space>
          <Button
            type="primary"
            icon={<Icon icon={SentIcon} />}
            onClick={() => navigate("/contacts")}
          >
            Записаться
          </Button>
        </Space>
      ),
      key: "contacts",
    },
  ];
  return (
    <div className="Header component">
      <Menu
        selectedKeys={[pathname]}
        mode="horizontal"
        items={items}
        style={{ display: "flex", justifyContent: "space-evenly", borderBottom: "none"}}
        overflowedIndicator={<Icon icon={CircleArrowDown01Icon} />}
      />
    </div>
  );
}
export default Header;
