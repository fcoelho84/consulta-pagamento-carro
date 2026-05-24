import { fetchWithRetry } from '../../../utils/fetchWithRetry';
import { xmlParser } from '../../../utils/XMLParser';
import { ProviderStrategy, VehicleDebtAdapter } from '../provider.interfaces';
import { ProviderBAdapter } from './provider-b.adapter';
import { ProviderBSchema } from './provider-b.schema';
class ProviderBStrategy implements ProviderStrategy {
  async getVehicle(plate: string): Promise<VehicleDebtAdapter> {
    const response = await fetchWithRetry(`http://localhost:3000/api/providers/b`)

    if (!response.ok) {
      throw new Error(JSON.stringify({ error: 'provider_b_unavailable' }))
    }

    const data = await response.text()
    const json = await xmlParser(data)
    const result = ProviderBSchema.safeParse(json)

    if (!result.success) {
      throw new Error(JSON.stringify({ error: 'invalid_response_from_provider_b' }))
    }

    return ProviderBAdapter.convert(result.data)

  }
}

export const providerBStrategy = new ProviderBStrategy()