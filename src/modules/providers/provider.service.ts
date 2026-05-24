import { ProviderStrategies } from "./provider.strategies";

class ProviderService {

  async fetch(plate: string) {
    for await (const provider of ProviderStrategies.getAll()) {
      try {
        const data = await provider.getVehicle(plate);
        return data;
      } catch (error) {
        console.error(JSON.stringify({ error: 'provider_error', message: (error as Error).message }))
      }
    }

    throw new Error(JSON.stringify({ error: 'all_providers_unavailable' }));
  }
}


export const providerService = new ProviderService()