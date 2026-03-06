import { useState } from "react";

interface Props {
  onClose: () => void;
  onSubmit: (data: { table: string; pax: string; waiter: string; notes: string }) => void;
}

const fields = [
  { label: "Número de Mesa", key: "table", type: "number", placeholder: "Ej: 5" },
  { label: "Comensales",     key: "pax",   type: "number", placeholder: "Ej: 3" },
  { label: "Camarero",       key: "waiter",type: "text",   placeholder: "Nombre" },
  { label: "Notas (opcional)", key: "notes", type: "text", placeholder: "Alergias, preferencias..." },
] as const;

export default function NewOrderModal({ onClose, onSubmit }: Props) {
  const [form, setForm] = useState({ table: "", pax: "", waiter: "", notes: "" });

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100,
    }}>
      <div style={{ background: "#fff", borderRadius: 16, padding: 32, width: 380, boxShadow: "0 8px 40px rgba(0,0,0,0.18)" }}>
        <h2 style={{ margin: "0 0 20px", fontSize: 18, fontWeight: 800 }}>Nuevo Pedido</h2>
        {fields.map((f) => (
          <div key={f.key} style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 700, color: "#6b7280", display: "block", marginBottom: 4 }}>
              {f.label}
            </label>
            <input
              type={f.type}
              placeholder={f.placeholder}
              value={form[f.key]}
              onChange={(e) => setForm((p) => ({ ...p, [f.key]: e.target.value }))}
              style={{
                width: "100%", padding: "9px 12px", borderRadius: 8,
                border: "1px solid #d1d5db", fontSize: 14, outline: "none", boxSizing: "border-box",
              }}
            />
          </div>
        ))}
        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: "10px 0", borderRadius: 8, border: "1px solid #d1d5db",
            background: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 14, color: "#374151",
          }}>Cancelar</button>
          <button onClick={() => onSubmit(form)} style={{
            flex: 1, padding: "10px 0", borderRadius: 8, border: "none",
            background: "#f59e0b", cursor: "pointer", fontWeight: 700, fontSize: 14, color: "#fff",
          }}>Crear Pedido</button>
        </div>
      </div>
    </div>
  );
}
