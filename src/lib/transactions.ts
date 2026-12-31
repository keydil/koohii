import type { BagItem } from "@/components/CartContext";
import type { EventBookingDraft } from "@/data/eventsData";

export type TransactionKind = "shop" | "event";
export type TransactionPaymentMethod = "qris" | "bank_transfer";
export type TransactionDeliveryMethod = "pickup" | "instant" | "ekspedisi";
export type TransactionStatus =
  | "awaiting_shipping"
  | "awaiting_payment"
  | "pending_verification"
  | "verified"
  | "rejected"
  | "processing"
  | "completed"
  | "cancelled";

export interface TransactionRecord {
  orderCode: string;
  kind: TransactionKind;
  status: TransactionStatus;
  rejectionReason?: string;
  createdAt: string;

  customerName: string;
  whatsapp: string;
  email?: string;
  deliveryMethod?: TransactionDeliveryMethod;
  shippingLabel?: string;
  shippingCost?: number;
  city?: string;
  address?: string;
  notes?: string;

  items: BagItem[];
  eventDetails: EventBookingDraft | null;
  subtotal: number;

  paymentMethod: TransactionPaymentMethod;
  selectedBank?: string;
  senderName?: string;
  proofUrl?: string | null;
  proofFileName?: string;
  proofIsPdf?: boolean;

  persistedToSupabase?: boolean;
  waAdminNotified?: boolean;
  waCustomerNotified?: boolean;
}

export const LOCAL_TRANSACTIONS_KEY = "javanica_orders_v1";

export function saveLocalTransaction(record: TransactionRecord) {
  try {
    const raw = window.localStorage.getItem(LOCAL_TRANSACTIONS_KEY);
    const existing: TransactionRecord[] = raw ? JSON.parse(raw) : [];
    const safeList = Array.isArray(existing)
      ? existing.filter((r) => r.orderCode !== record.orderCode)
      : [];
    // Avoid storing massive base64 blobs in localStorage if proofUrl is a data URI
    const compact: TransactionRecord = {
      ...record,
      proofUrl:
        record.proofUrl && record.proofUrl.startsWith("data:")
          ? record.proofUrl.length < 350_000
            ? record.proofUrl
            : null
          : record.proofUrl,
    };
    window.localStorage.setItem(
      LOCAL_TRANSACTIONS_KEY,
      JSON.stringify([compact, ...safeList.slice(0, 9)])
    );
  } catch {
    // ignore quota errors
  }
}

export function getLocalTransaction(orderCode: string): TransactionRecord | null {
  try {
    const raw = window.localStorage.getItem(LOCAL_TRANSACTIONS_KEY);
    if (!raw) return null;
    const list: TransactionRecord[] = JSON.parse(raw);
    if (!Array.isArray(list)) return null;
    return list.find((r) => r.orderCode === orderCode) || null;
  } catch {
    return null;
  }
}

export function getLatestLocalTransaction(): TransactionRecord | null {
  try {
    const raw = window.localStorage.getItem(LOCAL_TRANSACTIONS_KEY);
    if (!raw) return null;
    const list: TransactionRecord[] = JSON.parse(raw);
    if (!Array.isArray(list) || list.length === 0) return null;
    return list[0] || null;
  } catch {
    return null;
  }
}
