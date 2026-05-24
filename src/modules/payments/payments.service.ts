import { DebtResponse } from "../debts/debts.interfaces";
import { PaymentStrategies } from "./payments.strategies";
import { PaymentOptionResponse } from "./payments.interface";

class PaymentsService {

  calculate(debts: DebtResponse[]) {
    if (!debts || debts.length === 0) {
      return [];
    }

    let total = 0;

    const options = debts.reduce((acc, debt) => {
      total += Number(debt.valor_atualizado);
      acc.push({
        "tipo": `SOMENTE_${debt.tipo}`,
        "valor_base": Number(debt.valor_atualizado),
        "pix": PaymentStrategies.get('PIX').calculate(Number(debt.valor_atualizado)),
        "cartao_credito": PaymentStrategies.get('CREDIT_CARD').calculate(Number(debt.valor_atualizado))
      });
      return acc;
    }, [] as PaymentOptionResponse[]);

    options.push({
      "tipo": "TOTAL",
      "valor_base": total,
      "pix": PaymentStrategies.get('PIX').calculate(total),
      "cartao_credito": PaymentStrategies.get('CREDIT_CARD').calculate(total)
    });


    return options;
  }

}

export const paymentsService = new PaymentsService();