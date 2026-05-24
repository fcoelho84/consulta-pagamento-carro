import { providerService } from "../providers/provider.service";
import { debtsService } from "../debts/debts.service";
import { paymentsService } from "../payments/payments.service";
import { PlateDto } from "./plate.dto";


class PlateService {
  async getPlate(plateId: string) {
    try {
      const data = await providerService.fetch(plateId);
      const debts = debtsService.calculate(data?.debts || []);
      const payments = paymentsService.calculate(debts ?? []);
      return PlateDto.convert(data, debts, payments);
    } catch (error) {
      throw error;
    }
  }
}

export const plateService = new PlateService();