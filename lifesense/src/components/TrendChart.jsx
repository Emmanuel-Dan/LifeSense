import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function TrendChart({ title, series }) {
  return (
    <div style={{
      background: "#1f1f1f",
      padding: "20px",
      borderRadius: "12px",
      color: "white",
      boxShadow: "0 0 10px rgba(0,0,0,0.5)"
    }}>
      <h3 style={{ marginBottom: "15px", opacity: 0.7 }}>{title}</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={series}>
          <XAxis dataKey="day" stroke="#999" />
          <YAxis stroke="#999" />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#00d4ff" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
