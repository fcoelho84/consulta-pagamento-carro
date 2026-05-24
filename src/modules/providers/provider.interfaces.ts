export interface VehicleDebtAdapter {
  vehicle: string;
  debts: {
    type: string;
    amount: number;
    due_date: string;
  }[];
}


export interface ProviderStrategy {
  getVehicle(plate: string): Promise<VehicleDebtAdapter | null>;
}

