
import { ProviderAResponse, ProviderASchema } from "./provider-a.schema"
import { fetchWithRetry } from "../../../utils/fetchWithRetry"
import { ProviderAAdapter } from "./provider-a.adapter"
import { ProviderStrategy } from "../provider.interfaces"

class ProviderAStrategy implements ProviderStrategy {
  async getVehicle(plate: string): Promise<ProviderAResponse> {
    const response = await fetchWithRetry(`http://localhost:3000/api/providers/a`)

    if (!response.ok) {
      throw new Error(JSON.stringify({ error: 'provider_a_unavailable' }))
    }

    const data = await response.json()

    const result = ProviderASchema.safeParse(data)

    if (!result.success) {
      throw new Error(JSON.stringify({ error: 'invalid_response_from_provider_a' }))
    }

    return ProviderAAdapter.convert(result.data)

  }
}

export const providerAStrategy = new ProviderAStrategy()