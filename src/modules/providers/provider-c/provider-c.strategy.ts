import { fetchWithRetry } from "../../../utils/fetchWithRetry"
import { ProviderStrategy } from "../provider.interfaces"

class ProviderCStrategy implements ProviderStrategy {
  async getVehicle(plate: string): Promise<any> {
    const response = await fetchWithRetry(`http://localhost:3000/api/providers/c`)

    if (!response.ok) {
      throw new Error(JSON.stringify({ error: 'provider_c_unavailable' }))
    }

    return await response.json()

  }
}

export const providerCStrategy = new ProviderCStrategy()