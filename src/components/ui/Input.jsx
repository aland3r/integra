export function Input({ label, type = "text", value, onChange, placeholder }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
      {label && (
        <label style={{ fontSize: "13px", fontWeight: "500", color: "#444" }}>
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          padding: "10px 12px",
          border: "1px solid #ddd",
          borderRadius: "6px",
          fontSize: "14px",
          outline: "none",
          transition: "border 0.2s",
        }}
        onFocus={(e) => (e.target.style.border = "1px solid #1a1a2e")}
        onBlur={(e) => (e.target.style.border = "1px solid #ddd")}
      />
    </div>
  );
}