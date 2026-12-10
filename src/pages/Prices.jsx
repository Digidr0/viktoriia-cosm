import PriceTable from "../components/PriceTable";
import "./prices.css";
import { Space, Spin, Alert, Button, Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { loadCatalog } from "../api/catalog";
import { useOnlineStatus } from "../hooks/useOnlineStatus";
import { searchServices } from "../utils/serviceSearch";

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

function Prices() {
  const location = useLocation();
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reload, setReload] = useState(0);
  const [query, setQuery] = useState("");
  const online = useOnlineStatus();
  const isWide = useWideLayout();

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const data = await loadCatalog();
        if (cancelled) return;
        setCategories(data.categories);
        setServices(data.services);
      } catch (err) {
        if (!cancelled) setError(err.message || "Ошибка загрузки данных");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [online, reload]);

  const servicesByCategory = useMemo(() => {
    const map = new Map();
    for (const s of services) {
      if (!map.has(s.category_id)) map.set(s.category_id, []);
      map.get(s.category_id).push(s);
    }
    return map;
  }, [services]);

  const categoryNames = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c.name])),
    [categories]
  );

  const isSearching = query.trim().length > 0;
  const matchedServices = useMemo(
    () => (isSearching ? searchServices(services, categoryNames, query) : null),
    [isSearching, services, categoryNames, query]
  );

  useEffect(() => {
    if (loading) return;
    let anchor;
    try {
      anchor = decodeURIComponent(location.hash.slice(1));
    } catch {
      return;
    }
    if (!anchor || anchor.startsWith("/")) return;
    const el = document.getElementById(anchor);
    if (el) {
      const t = setTimeout(
        () => el.scrollIntoView({ behavior: "smooth", block: "start" }),
        150
      );
      return () => clearTimeout(t);
    }
  }, [loading, categories, location.hash]);

  const visibleCategories = useMemo(() => {
    if (!isSearching) {
      return categories.map((cat) => ({
        cat,
        services: servicesByCategory.get(cat.id) || [],
      }));
    }
    const byCat = new Map();
    for (const service of matchedServices) {
      if (!byCat.has(service.category_id)) byCat.set(service.category_id, []);
      byCat.get(service.category_id).push(service);
    }
    return categories
      .filter((cat) => byCat.has(cat.id))
      .map((cat) => ({ cat, services: byCat.get(cat.id) }));
  }, [isSearching, categories, servicesByCategory, matchedServices]);

  if (loading) {
    return (
      <div className="Prices Page" style={{ textAlign: "center", padding: "4em" }}>
        <Spin size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="Prices Page" style={{ padding: "2em" }}>
        <Alert
          type="error"
          message="Не удалось загрузить прайс"
          description={error}
          showIcon
          action={<Button disabled={!online} onClick={() => setReload((value) => value + 1)}>Повторить</Button>}
        />
      </div>
    );
  }

  return (
    <div className="Prices Page">
      <Space
        align="start"
        size={8}
        className="price-tooltip"
        direction="vertical"
      >
        <div>
          Цены на
          {` ${new Date().toLocaleString("ru", { month: "long" })}
           ${new Date().getFullYear()}`}{" "}

        </div>
      </Space>

      <div className="price-search">
        <Input
          allowClear
          size="large"
          className="price-search-input"
          aria-label="Поиск по услугам"
          placeholder={isWide ? "Найти процедуру — например, массаж или пилинг" : "Найти процедуру"}
          prefix={<SearchOutlined className="price-search-icon" aria-hidden="true" />}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        {isSearching ? (
          <p className="price-search-status" role="status">
            {matchedServices.length > 0
              ? `Найдено: ${matchedServices.length}`
              : "Ничего не найдено. Попробуйте другое слово."}
          </p>
        ) : null}
      </div>

      <div>
        {visibleCategories.map(({ cat, services: rows }) => (
          <PriceTable
            key={cat.id}
            name={cat.name}
            slug={cat.slug}
            description={cat.description}
            subtitle={cat.subtitle}
            services={rows}
          />
        ))}
        {isSearching && matchedServices.length === 0 ? (
          <p className="price-search-empty">По запросу «{query.trim()}» ничего не найдено.</p>
        ) : null}
      </div>
    </div>
  );
}

export default Prices;
