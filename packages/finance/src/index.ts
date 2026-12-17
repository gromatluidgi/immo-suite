import Decimal from "decimal.js";

export type CurrencyCode = string & { readonly __currencyCode: unique symbol };
export type RoundingMode = "half-up" | "half-even" | "down" | "up";

const roundingModes: Record<RoundingMode, Decimal.Rounding> = {
  "half-up": Decimal.ROUND_HALF_UP,
  "half-even": Decimal.ROUND_HALF_EVEN,
  down: Decimal.ROUND_DOWN,
  up: Decimal.ROUND_UP,
};

export function currencyCode(value: string): CurrencyCode {
  if (!/^[A-Z]{3}$/.test(value)) throw new Error("Currency must be an uppercase ISO 4217 code.");
  return value as CurrencyCode;
}

export function minorUnitsToDecimal(minorUnits: number): Decimal {
  if (!Number.isSafeInteger(minorUnits)) throw new Error("Minor units must be a safe integer.");
  return new Decimal(minorUnits).div(100);
}

export function decimalToMinorUnits(
  amount: Decimal.Value,
  rounding: RoundingMode = "half-up",
): number {
  const result = new Decimal(amount).mul(100).toDecimalPlaces(0, roundingModes[rounding]);
  if (!result.abs().lte(Number.MAX_SAFE_INTEGER))
    throw new Error("Amount exceeds the safe integer range.");
  return result.toNumber();
}

export function percentageOf(amount: Decimal.Value, percentage: Decimal.Value): Decimal {
  return new Decimal(amount).mul(percentage).div(100);
}

export function formatCurrency(
  amount: Decimal.Value,
  currency: CurrencyCode | "EUR" = "EUR",
  locale = "fr-FR",
) {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(
    new Decimal(amount).toNumber(),
  );
}

export { Decimal };
