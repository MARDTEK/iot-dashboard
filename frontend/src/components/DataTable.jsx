import { fmtDate } from '../lib/format';

export default function DataTable({ rows = [] }) {
  if (rows.length === 0) {
    return <p className="loading">No hay datos para mostrar.</p>;
  }

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Temperatura</th>
          <th>Humedad</th>
          <th>Presión</th>
          <th>Calidad Aire</th>
          <th>Polvo</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r._id}>
            <td>{fmtDate(r.timestamp)}</td>
            <td>{r.temp} °C</td>
            <td>{r.humidity} %</td>
            <td>{r.pressure} hPa</td>
            <td>{r["air_quality"] ?? "-"}</td>
            <td>{r["dust_concentration"]} µg/m³</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
