export type PaymentStatus = "CREATED" | "PENDING" | "PROCESSING" | "PAID" | "FAILED" | "EXPIRED" | "REFUND_PENDING" | "REFUNDED" | "REVIEW";
export interface ProviderStatusResult {
  providerTransactionId: string; providerStatus: string; status: PaymentStatus;
  amount: number; currency: string; orderReference: string;
}
export interface PaymentProviderAdapter {
  name: "famgateway" | "atlos";
  createPayment(i: { orderId: string; amount: number; currency: string }): Promise<{ providerTransactionId: string; redirectUrl?: string }>;
  /** Authenticated server-side status fetch. Must map provider statuses to PaymentStatus. */
  fetchStatus(providerTransactionId: string): Promise<ProviderStatusResult>;
}
export class ProviderNotConfigured extends Error {}
