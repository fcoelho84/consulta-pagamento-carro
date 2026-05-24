import { DebtResponse } from "../debts/debts.interfaces";
import { PaymentOptionResponse } from "../payments/payments.interface";
import { VehicleDebtAdapter } from "../providers/provider.interfaces";
type Vehicle = VehicleDebtAdapter | null;
type Debts = DebtResponse[];
type Options = PaymentOptionResponse[];


export class PlateDto {
  private constructor(vehicle: Vehicle, debts: Debts, payment: Options) {
    Object.assign(this, {
      "placa": vehicle?.vehicle,
      "debitos": debts,
      "pagamentos": {
        "opcoes": payment
      }
    });
  }
  static convert(vehicle: Vehicle, debts: Debts, payment: Options) {
    return new PlateDto(vehicle, debts, payment);
  }
}