export default function KPIWidget({ title, value }) {
  return (
    <div style={{
      background: "#1f1f1f",
      padding: "20px",
      borderRadius: "12px",
      color: "white",
      boxShadow: "0 0 10px rgba(0,0,0,0.5)"
    }}>
      <h3 style={{ marginBottom: "8px", opacity: 0.7 }}>{title}</h3>
      <h1 style={{ fontSize: "32px" }}>{value}</h1>
    </div>
  );
}
