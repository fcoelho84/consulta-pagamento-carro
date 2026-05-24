import { VehicleDebtAdapter } from "../providers/provider.interfaces";


export interface DebtResponse {
  "tipo": string;
  "valor_original": string;
  "valor_atualizado": string;
  "vencimento": string;
  "dias_atraso": number;

}

export interface DebtStrategy {
  calculate(debt: VehicleDebtAdapter['debts'][0]): DebtResponse;
}