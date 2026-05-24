import { VehicleDebtAdapter } from "../providers/provider.interfaces";
import { DebtStrategy } from "./debts.interfaces";
import { differenceInDays } from "date-fns";
import { money } from "../../utils/money";
import { percentageToDecimal } from "../../utils/percentagem";

class IpvaStrategy implements DebtStrategy {
  private fee = percentageToDecimal(0.33);
  private cap = percentageToDecimal(20);


  calculate(debt: VehicleDebtAdapter['debts'][0]) {
    const overdueDays = differenceInDays(new Date(), new Date(debt.due_date));

    const dto = {
      tipo: "IPVA",
      valor_original: debt.amount.toString(),
      valor_atualizado: debt.amount.toString(),
      vencimento: debt.due_date,
      dias_atraso: overdueDays
    };

    if (overdueDays > 0) {
      const fee = Math.min(debt.amount * this.fee * overdueDays, debt.amount * this.cap);
      dto.valor_atualizado = money(debt.amount + fee).toString();
    }

    return dto;
  }
}

export const ipvaStrategy = new IpvaStrategy();

