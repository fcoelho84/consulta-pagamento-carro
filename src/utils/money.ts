import Decimal from 'decimal.js';

export const money = (value: number | string): number => {

  return new Decimal(value)
    .toDecimalPlaces(
      2,
      Decimal.ROUND_HALF_UP
    )
    .toNumber();
}