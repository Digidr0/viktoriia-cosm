import "./App.css";
import { lazy, Suspense } from "react";
import {
  Routes,
  Route,
  Navigate,
  BrowserRouter as Router,
  useLocation,
} from "react-router-dom";
import Header from "./components/Header";
import Welcome from "./pages/Welcome";
import { useOnlineStatus } from "./hooks/useOnlineStatus";
import { Alert, ConfigProvider, Layout, FloatButton, Spin } from "antd";
import ruRU from "antd/locale/ru_RU";

// The whole admin area (Supabase auth, forms, tables, drag-and-drop) is split
// into its own chunk and only fetched when someone opens /admin.
const AdminApp = lazy(() => import("./AdminApp"));
// Catalog pages talk to Supabase, so they load on navigation, not with the landing page.
const Prices = lazy(() => import("./pages/Prices"));
const Promotions = lazy(() => import("./pages/Promotions"));
const Contacts = lazy(() => import("./pages/Contacts"));

function AppShell() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");
  const online = useOnlineStatus();

  return (
    <div className="App" style={isAdmin ? { height: "auto", minHeight: "100%" } : undefined}>
      {!online && (
        <Alert
          banner
          showIcon
          type="warning"
          message="Нет соединения с интернетом. Сохранение недоступно. Введённые данные остаются в открытой форме."
          role="status"
        />
      )}
      {!isAdmin ? (
        <Layout style={{ backgroundColor: "transparent " }}>
          <Header />
          <Suspense
            fallback={
              <div
                style={{
                  display: "grid",
                  placeItems: "center",
                  minHeight: "60vh",
                }}
              >
                <Spin size="large" />
              </div>
            }
          >
            <Routes>
              <Route path="/welcome" element={<Welcome />} />
              <Route path="/prices" element={<Prices />} />
              <Route path="/promotions" element={<Promotions />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/*" element={<Navigate to="/welcome" replace />} />
            </Routes>
          </Suspense>
        </Layout>
      ) : (
        <Suspense
          fallback={
            <div
              style={{
                display: "grid",
                placeItems: "center",
                minHeight: "60vh",
              }}
            >
              <Spin size="large" />
            </div>
          }
        >
          <Routes>
            <Route path="/admin/*" element={<AdminApp />} />
          </Routes>
        </Suspense>
      )}
      {!isAdmin ? <FloatButton.BackTop /> : null}
    </div>
  );
}

function App() {
  return (
    <ConfigProvider
      locale={ruRU}
      theme={{
        token: {
          colorPrimary: getComputedStyle(document.body).getPropertyValue(
            "--accent-color"
          ),
          colorText: "#555",
          fontFamily: [
            "Comfortaa",
            "cursive",
            "Helvetica",
            "Arial",
            "sans-serif",
          ],
          borderRadius: 10,
        },
        components: {
          Menu: {
            fontSize: 16,
            margin: 4,
          },
        },
      }}
    >
      <Router basename={import.meta.env.BASE_URL}>
        <AppShell />
      </Router>
    </ConfigProvider>
  );
}

export default App;
