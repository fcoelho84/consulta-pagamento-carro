import { percentageToDecimal } from "../../utils/percentagem";
import { money } from "../../utils/money";
import { PaymentStrategy, PixData } from "./payments.interface";


class PixStrategy implements PaymentStrategy<PixData> {
  private discount = percentageToDecimal(95)

  calculate(payment: number): PixData {
    return {
      total_com_desconto: money(payment * this.discount).toString()
    };
  }

}

export const pixStrategy = new PixStrategy()