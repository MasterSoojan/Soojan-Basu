import { useState } from "react";
import { Lock, ShieldCheck, ShoppingBag } from "lucide-react";

type VisitorRole = "shopper" | "admin";
type MutationAction = "place_order" | "update_price";

const catalog = [
  { id: "choco", name: "Double Choco Chunk", stock: 24 },
  { id: "pistachio", name: "Roasted Pistachio", stock: 12 },
  { id: "caramel", name: "Sea-Salt Caramel", stock: 18 },
];

/**
 * Interactive simulator demonstrating VRCookiez Supabase Auth + Postgres RLS policies
 * across public storefront shoppers and authenticated admin controllers.
 */
export function VrcookiezFlowSim() {
  const [role, setRole] = useState<VisitorRole>("shopper");
  const [selectedSku, setSelectedSku] = useState(catalog[0].id);
  const [lastLog, setLastLog] = useState<string>(
    "Select a role and test a Supabase Postgres RLS policy query.",
  );
  const [statusOk, setStatusOk] = useState<boolean | null>(null);

  function executeQuery(action: MutationAction) {
    const sku = catalog.find((item) => item.id === selectedSku) ?? catalog[0];
    if (action === "place_order") {
      setStatusOk(true);
      setLastLog(
        `201 CREATED · RLS policy (anon/auth INSERT on orders) allowed order for "${sku.name}".`,
      );
      return;
    }

    if (role === "admin") {
      setStatusOk(true);
      setLastLog(
        `200 OK · JWT claim role="admin" verified; updated "${sku.name}" inventory & revalidated edge cache.`,
      );
    } else {
      setStatusOk(false);
      setLastLog(
        `403 FORBIDDEN · Postgres RLS blocked UPDATE on products (requires authenticated admin JWT).`,
      );
    }
  }

  return (
    <div className="sim-stage">
      <div className="sim-controls-row">
        <div className="sim-controls-row" role="group" aria-label="Session role">
          <button
            type="button"
            className="domain-pill"
            aria-pressed={role === "shopper"}
            onClick={() => setRole("shopper")}
          >
            <ShoppingBag size={13} aria-hidden="true" />
            <span>Role: Public Shopper</span>
          </button>
          <button
            type="button"
            className="domain-pill"
            aria-pressed={role === "admin"}
            onClick={() => setRole("admin")}
          >
            <ShieldCheck size={13} aria-hidden="true" />
            <span>Role: Admin JWT</span>
          </button>
        </div>

        <select
          aria-label="Select cookie SKU"
          className="toolkit-search-input"
          style={{ width: "auto", padding: "0.42rem 0.7rem" }}
          value={selectedSku}
          onChange={(e) => setSelectedSku(e.target.value)}
        >
          {catalog.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} ({item.stock} in stock)
            </option>
          ))}
        </select>
      </div>

      <div className="sim-controls-row">
        <button
          type="button"
          className="button primary"
          onClick={() => executeQuery("place_order")}
        >
          POST /orders (Checkout)
        </button>
        <button
          type="button"
          className="button secondary"
          onClick={() => executeQuery("update_price")}
        >
          <Lock size={14} aria-hidden="true" />
          <span>PATCH /products (Admin Edit)</span>
        </button>
      </div>

      <div
        className={`sim-node${
          statusOk === true
            ? " is-done"
            : statusOk === false
              ? " is-fallback"
              : ""
        }`}
      >
        <span className="eyebrow">SUPABASE RLS AUDIT LOG</span>
        <span className="font-mono-tech" style={{ fontSize: "0.8rem" }}>
          {lastLog}
        </span>
      </div>
    </div>
  );
}
