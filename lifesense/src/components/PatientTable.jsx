export default function PatientTable({ patients }) {
  return (
    <div style={{
      background: "#1f1f1f",
      padding: "20px",
      borderRadius: "12px",
      color: "white",
      boxShadow: "0 0 10px rgba(0,0,0,0.5)",
      overflowX: "auto"
    }}>
      <h3 style={{ marginBottom: "15px", opacity: 0.7 }}>Patient List</h3>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left", background: "#333" }}>
            <th style={{ padding: "10px" }}>Name</th>
            <th style={{ padding: "10px" }}>Age</th>
            <th style={{ padding: "10px" }}>Condition</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((p, index) => (
            <tr key={index} style={{ borderBottom: "1px solid #444" }}>
              <td style={{ padding: "8px" }}>{p.name}</td>
              <td style={{ padding: "8px" }}>{p.age}</td>
              <td style={{ padding: "8px" }}>{p.condition}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
