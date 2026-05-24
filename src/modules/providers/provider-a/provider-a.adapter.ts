import { ProviderAResponse } from "./provider-a.schema";
import { VehicleDebtAdapter } from "../provider.interfaces";

export class ProviderAAdapter implements VehicleDebtAdapter {
  public vehicle = '';
  public debts: VehicleDebtAdapter['debts'] = [];

  private constructor(response: ProviderAResponse) {
    this.vehicle = response.vehicle;
    this.debts = response.debts;
  }

  static convert(response: ProviderAResponse) {
    return new ProviderAAdapter(response);
  }

}

