import { DebtStrategy } from "./debts.interfaces";
import { ipvaStrategy } from "./ipva.strategy";
import { multaStrategy } from "./multa.strategy";

export class DebtsStrategies {
  private static map: Record<string, DebtStrategy> = {
    'IPVA': ipvaStrategy,
    'MULTA': multaStrategy
  }

  static get(debtType: string) {
    if (!this.map[debtType]) {
      throw new Error(JSON.stringify({ "error": "unknown_debt_type", "type": debtType }))
    }

    return this.map[debtType];
  }

}