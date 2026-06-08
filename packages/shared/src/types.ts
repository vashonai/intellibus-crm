export type ID = string;

export type DealStage =
  | "lead"
  | "qualified"
  | "proposal"
  | "negotiation"
  | "won"
  | "lost";

export interface Contact {
  id: ID;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

export interface Customer {
  id: ID;
  name: string;
  industry?: string;
  contacts: Contact[];
  createdAt: string;
}

export interface Deal {
  id: ID;
  customerId: ID;
  title: string;
  amount: number;
  stage: DealStage;
  closeDate?: string;
}
