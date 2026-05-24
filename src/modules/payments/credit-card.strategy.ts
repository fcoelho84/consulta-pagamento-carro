import { percentageToDecimal } from "../../utils/percentagem";
import { money } from "../../utils/money";
import { CreditCardData, PaymentStrategy } from "./payments.interface";


class CreditCardStrategy implements PaymentStrategy<CreditCardData> {
  private fee = percentageToDecimal(2.5)

  calculatePMT(payment: number, month: number): number {
    const pow = Math.pow(1 + this.fee, month);
    return payment * this.fee * pow / (pow - 1);
  }

  calculate(payment: number): CreditCardData {
    return {
      parcelas: [
        {
          quantidade: 1,
          valor_parcela: money(payment).toString()
        },
        {
          quantidade: 6,
          valor_parcela: money(this.calculatePMT(payment, 6)).toString()
        },
        {
          quantidade: 12,
          valor_parcela: money(this.calculatePMT(payment, 12)).toString()
        }
      ]
    };
  }

}

export const creditCardStrategy = new CreditCardStrategy()