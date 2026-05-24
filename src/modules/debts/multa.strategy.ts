import { DebtStrategy } from "./debts.interfaces";
import { differenceInDays } from "date-fns";
import { money } from "../../utils/money";
import { percentageToDecimal } from "../../utils/percentagem";
import { VehicleDebtAdapter } from "../providers/provider.interfaces";

class MultaStrategy implements DebtStrategy {
  private fee = percentageToDecimal(1.1);

  calculate(debt: VehicleDebtAdapter['debts'][0]) {
    const overdueDays = differenceInDays(new Date(), new Date(debt.due_date));

    const dto = {
      tipo: "MULTA",
      valor_original: debt.amount.toString(),
      valor_atualizado: debt.amount.toString(),
      vencimento: debt.due_date,
      dias_atraso: overdueDays
    };


    if (overdueDays > 0) {
      dto.valor_atualizado = money(debt.amount * this.fee * overdueDays).toString();
    }

    return dto;
  }
}

export const multaStrategy = new MultaStrategy();
