import express from "express";
import cors from "cors";
import { fullName, type Customer } from "@intellibus/shared";

const app = express();
app.use(cors());
app.use(express.json());

const customers: Customer[] = [
  {
    id: "1",
    name: "Acme Corp",
    industry: "Manufacturing",
    createdAt: new Date().toISOString(),
    contacts: [
      { id: "c1", firstName: "Jane", lastName: "Doe", email: "jane@acme.test" },
    ],
  },
  {
    id: "2",
    name: "Globex",
    industry: "Logistics",
    createdAt: new Date().toISOString(),
    contacts: [
      { id: "c2", firstName: "John", lastName: "Smith", email: "john@globex.test" },
    ],
  },
];

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/customers", (_req, res) => {
  res.json(customers);
});

app.get("/customers/:id", (req, res) => {
  const customer = customers.find((c) => c.id === req.params.id);
  if (!customer) {
    res.status(404).json({ error: "Customer not found" });
    return;
  }
  const primary = customer.contacts[0];
  res.json({
    ...customer,
    primaryContact: primary ? fullName(primary) : null,
  });
});

const port = Number(process.env.PORT ?? 3001);
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
