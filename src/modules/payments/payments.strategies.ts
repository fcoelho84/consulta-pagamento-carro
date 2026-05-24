import { PaymentStrategy } from "./payments.interface";
import { creditCardStrategy } from "./credit-card.strategy";
import { pixStrategy } from "./pix.strategy";


export class PaymentStrategies {
  private static map: Record<string, PaymentStrategy<any>> = {
    'CREDIT_CARD': creditCardStrategy,
    'PIX': pixStrategy
  }

  static get(paymentType: string) {
    if (!this.map[paymentType]) {
      throw new Error(JSON.stringify({ "error": "unknown_payment_type", "type": paymentType }))
    }

    return this.map[paymentType];
  }

}