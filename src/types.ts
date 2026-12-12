export interface CheckoutFormData {
  name: string;
  email: string;
  whatsapp: string;
  paymentMethod: 'mercadopago' | 'card' | 'transfer';
}
