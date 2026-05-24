

import { providerAStrategy } from './provider-a/provider-a.strategy';
import { providerBStrategy } from './provider-b/provider-b.strategy';
import { ProviderStrategy } from './provider.interfaces';
import { providerCStrategy } from './provider-c/provider-c.strategy';

export class ProviderStrategies {
  private static mapper: Record<string, ProviderStrategy> = {
    'C': providerCStrategy,
    'A': providerAStrategy,
    'B': providerBStrategy
  }

  static getAll() {
    return Object.values(this.mapper);
  }

  static get(provider: 'A' | 'B') {
    if (!this.mapper[provider]) {
      throw new Error(JSON.stringify({ "error": "unknown_provider", "provider": provider }))
    }

    return this.mapper[provider];
  }

}
