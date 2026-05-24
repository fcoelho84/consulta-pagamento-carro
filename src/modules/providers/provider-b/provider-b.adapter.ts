import { VehicleDebtAdapter } from "../provider.interfaces";
import { ProviderBResponse } from "./provider-b.schema";

export class ProviderBAdapter implements VehicleDebtAdapter {
  public vehicle = '';
  public debts: VehicleDebtAdapter['debts'] = [];

  private constructor({ response }: ProviderBResponse) {
    this.vehicle = response.plate;
    this.debts = response.debts?.debt?.map(debt => ({
      type: debt.category,
      amount: debt.value,
      due_date: debt.expiration
    })) || [];
  }

  static convert(response: ProviderBResponse) {
    return new ProviderBAdapter(response);
  }

}

