import {
  LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="label">{label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: p.color }}>{`${p.name}: ${p.value}`}</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function SensorLineChart({ data, theme }) {
  const isDark = theme === 'dark';
  const textColor = isDark ? '#e0e0e0' : '#333';
  const gridColor = isDark ? '#555' : '#ccc';

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data}
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
        <XAxis dataKey="timestamp" tick={{ fill: textColor }} />
        <YAxis tick={{ fill: textColor }} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ color: textColor }} />
        <Line type="monotone" dataKey="temp" stroke="#ef4444" name="Temp (°C)" />
        <Line type="monotone" dataKey="humidity" stroke="#3b82f6" name="Humedad (%)" />
        <Line type="monotone" dataKey="pressure" stroke="#10b981" name="Presión (hPa)" />
        <Line type="monotone" dataKey="dust" stroke="#8b5cf6" name="Polvo (µg/m³)" />
      </LineChart>
    </ResponsiveContainer>
  );
}
