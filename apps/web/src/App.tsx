import { useEffect, useState } from "react";
import { Button, Card } from "@intellibus/ui";
import { formatCurrency, type Customer } from "@intellibus/shared";

const API_URL = "http://localhost:3001";

export function App() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_URL}/customers`)
      .then((r) => r.json() as Promise<Customer[]>)
      .then(setCustomers)
      .catch(() => setError("Could not reach the API. Is it running on :3001?"));
  }, []);

  return (
    <main
      style={{
        fontFamily: "system-ui, sans-serif",
        maxWidth: 720,
        margin: "40px auto",
        padding: 16,
      }}
    >
      <h1>Intellibus CRM</h1>
      <p style={{ color: "#6b7280" }}>
        Example app wired to @intellibus/ui and @intellibus/shared.
      </p>
      {error ? <p style={{ color: "#dc2626" }}>{error}</p> : null}
      <div style={{ display: "grid", gap: 12 }}>
        {customers.map((c) => (
          <Card key={c.id} title={c.name}>
            <p style={{ margin: "0 0 8px", color: "#6b7280" }}>
              {c.industry ?? "—"}
            </p>
            <p style={{ margin: 0 }}>Sample deal value: {formatCurrency(12500)}</p>
          </Card>
        ))}
      </div>
      <div style={{ marginTop: 16 }}>
        <Button onClick={() => window.alert("Hello from @intellibus/ui")}>
          Primary action
        </Button>
      </div>
    </main>
  );
}
