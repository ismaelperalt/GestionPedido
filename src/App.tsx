import { useState } from "react";
import { initialOrders, servedOrdersData } from "./data";
import type{ Order, ServedOrder } from "./types";
import Header from "./components/Header";
import Column from "./components/Column";
import ServedToday from "./components/ServedToday";
import NewOrderModal from "./components/NewOrderModal";

const nextStatus: Record<string, string> = {
  pending: "preparing",
  preparing: "ready",
  ready: "served",
};

export default function App() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [served, setServed] = useState<ServedOrder[]>(servedOrdersData);
  const [showModal, setShowModal] = useState(false);

  const handleAction = (id: number) => {
    setOrders((prev) => {
      const updated = prev.map((o) => {
        if (o.id !== id) return o;
        const ns = nextStatus[o.status];
        if (ns === "served") return null;
        return { ...o, status: ns };
      });
      const removed = prev.find((o) => o.id === id);
      if (removed && nextStatus[removed.status] === "served") {
        setServed((s) => [
          ...s,
          { id: removed.id, table: removed.table, waiter: removed.waiter, status: "served" },
        ]);
      }
      return updated.filter(Boolean) as Order[];
    });
  };

  const handleAddOrder = (newOrder: { table: string; pax: string; waiter: string; notes: string }) => {
    const order: Order = {
      id: Date.now(),
      table: parseInt(newOrder.table),
      pax: parseInt(newOrder.pax),
      waiter: newOrder.waiter,
      time: 0,
      status: "pending",
      notes: newOrder.notes || null,
      delayed: false,
      items: [],
    };
    setOrders((prev) => [...prev, order]);
    setShowModal(false);
  };

  const columns: Array<"pending" | "preparing" | "ready"> = ["pending", "preparing", "ready"];

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", fontFamily: "'Nunito', 'Segoe UI', sans-serif" }}>
      <Header activeCount={orders.length} onNewOrder={() => setShowModal(true)} />
      <div style={{ padding: "24px 28px" }}>
        <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
          {columns.map((status) => (
            <Column
              key={status}
              status={status}
              orders={orders.filter((o) => o.status === status)}
              onAction={handleAction}
            />
          ))}
        </div>
        <ServedToday served={served} />
      </div>
      {showModal && (
        <NewOrderModal onClose={() => setShowModal(false)} onSubmit={handleAddOrder} />
      )}
    </div>
  );
}