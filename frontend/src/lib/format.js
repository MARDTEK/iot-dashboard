// src/lib/format.js

// Formatear fecha/hora
export function fmtDate(isoString) {
  try {
    return new Date(isoString).toLocaleString()
  } catch {
    return isoString
  }
}

// Extraer KPIs (último registro)
export function pickKpis(rows) {
  if (!rows || rows.length === 0) {
    return { temp: '-', humidity: '-', pressure: '-', airQuality: '-' }
  }
  const last = rows[0] // asumimos orden descendente
  return {
    temp: last.temp ?? '-',
    humidity: last.humidity ?? '-',
    pressure: last.pressure ?? '-',
    airQuality: last['air_quality'] ?? last.airQuality ?? '-'
  }
}

// Convertir a serie de datos para gráficas
export function toChartSeries(rows) {
  return rows.map(r => ({
    timestamp: fmtDate(r.timestamp),
    temp: Number(r.temp ?? 0),
    humidity: Number(r.humidity ?? 0),
    pressure: Number(r.pressure ?? 0),
    dust: Number(r["dust-concentration"] ?? 0)
  })).reverse()
}