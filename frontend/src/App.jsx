import { useEffect, useState } from "react";
import KpiCard from "./components/KpiCard.jsx";
import DataTable from "./components/DataTable.jsx";
import SensorLineChart from "./components/SensorLineChart.jsx";
import Layout from "./components/Layout.jsx";
import { fetchSensorData } from "./lib/api.js";
import { pickKpis, toChartSeries } from "./lib/format.js";

export default function App() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme || "light";
  });

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  async function loadData() {
    try {
      setLoading(true);
      const data = await fetchSensorData(50);
      setRows(data);
      setError(null);
    } catch (err) {
      console.error("❌ Error cargando datos:", err);
      setError("No se pudieron cargar los datos");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
    const id = setInterval(loadData, 5000); // refresco cada 5s
    return () => clearInterval(id);
  }, []);

  const kpis = pickKpis(rows);
  const chartData = toChartSeries(rows);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <Layout theme={theme} toggleTheme={toggleTheme}>
      {error && <div className="error">{error}</div>}
      {loading && rows.length === 0 && <p className="loading">Cargando datos...</p>}

      <div className="chart-card">
        <h2>Evolución de Sensores</h2>
        <SensorLineChart data={chartData} theme={theme} />
      </div>

      <div className="kpi-grid">
        <KpiCard title="Temperatura" value={`${kpis.temp} °C`} icon="🌡️" />
        <KpiCard title="Humedad" value={`${kpis.humidity} %`} icon="💧" />
        <KpiCard title="Presión" value={`${kpis.pressure} hPa`} icon="💨" />
        <KpiCard title="Calidad del Aire" value={kpis.airQuality} icon="🍃" />
      </div>

      <div className="table-card">
        <h2>Histórico de Datos</h2>
        <DataTable rows={rows} />
      </div>
    </Layout>
  );
}
