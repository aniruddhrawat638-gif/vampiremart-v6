import { PaymentProviderAdapter, ProviderNotConfigured } from "./types";
// NOT IMPLEMENTED. Needs from official ATLOS docs: base URL, auth method, create/status endpoints,
// fields, status map, amount/currency semantics for crypto, polling limits.
const nope = () => { throw new ProviderNotConfigured("ATLOS adapter not implemented: requires official API documentation"); };
export const atlos: PaymentProviderAdapter = { name: "atlos", createPayment: async () => nope(), fetchStatus: async () => nope() };
