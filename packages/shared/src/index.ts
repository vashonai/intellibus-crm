export * from "./types";

export function formatCurrency(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}

export function fullName(contact: {
  firstName: string;
  lastName: string;
}): string {
  return `${contact.firstName} ${contact.lastName}`.trim();
}
