import { DebtsStrategies } from "./debts.strategies";

import { DebtResponse } from "./debts.interfaces";
import { VehicleDebtAdapter } from "../providers/provider.interfaces";

class DebtsService {

  calculate(debts: VehicleDebtAdapter['debts']) {
    if (!debts) return debts;

    const response = debts.reduce((acc, debt) => {
      try {
        const strategy = DebtsStrategies.get(debt.type);
        const result = strategy.calculate(debt);
        acc.push(result);
      } catch (error) {
        console.warn((error as Error).message);
      }
      return acc;
    }, [] as DebtResponse[]);

    if (response.length === 0 && debts.length > 0) {
      throw new Error(JSON.stringify({ error: "unknown_debt_type" }));
    }

    return response;
  }

}

export const debtsService = new DebtsService();