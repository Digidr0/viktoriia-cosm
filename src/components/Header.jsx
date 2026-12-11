import { Button, Menu, Space } from "antd";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { DownCircleOutlined, UnorderedListOutlined, SendOutlined, FireTwoTone, HomeOutlined, PhoneOutlined } from "@ant-design/icons";
function Header(props) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const items = [
    {
      label: <Link to={`/welcome`}>Главная</Link>,
      key: "/welcome",
      icon: <HomeOutlined />,
    },
    {
      label: <Link to={`/prices`}>Прайсы</Link>,
      key: "/prices",
      icon: <UnorderedListOutlined />,
    },
    {
      label: <Link to={`/promotions`}>Новое</Link>,
      key: "/promotions",
      icon: <FireTwoTone twoToneColor="#ffa962" />,
    },
    {
      label: <Link to={`/contacts`}>Контакты</Link>,
      key: "/contacts",
      icon: <PhoneOutlined />,
    },
    {
      label: (
        <Space>
          <Button
            type="primary"
            icon={<SendOutlined />}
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
        overflowedIndicator={<DownCircleOutlined />}
      />
    </div>
  );
}
export default Header;
