export type PixData = {
  "total_com_desconto": string;
}

export type CreditCardData = {
  "parcelas": {
    "quantidade": number;
    "valor_parcela": string;
  }[]
}

export type PaymentOptionResponse = {
  "tipo": string;
  "valor_base": number;
  "pix": PixData;
  "cartao_credito": CreditCardData;
}

export interface PaymentStrategy<Response = PixData | CreditCardData> {
  calculate(payment: number): Response;
}