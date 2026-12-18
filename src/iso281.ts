/**
 * ISO 281 Basic & Modified Bearing Rating Life (L10 / L10h / Lna)
 * Online interactive workbench: https://www.jmpbearings.com/tools/bearing-life-calculator
 */
export type BearingRollingType = "ball" | "roller";

export function calculateBearingLife(params: {
  type: BearingRollingType;
  dynamicLoadKn: number;
  equivalentLoadKn: number;
  rpm: number;
  a1?: number;
}) {
  const { type, dynamicLoadKn: C, equivalentLoadKn: P, rpm: n, a1 = 1.0 } = params;
  if (C <= 0 || P <= 0 || n <= 0) throw new Error("C, P, and rpm must be positive");
  const p = type === "ball" ? 3 : 10 / 3;
  const l10RevsMillion = Math.pow(C / P, p);
  const l10Hours = (1e6 / (60 * n)) * l10RevsMillion;
  const lnaHours = a1 * l10Hours;
  return { exponent: p, l10RevsMillion, l10Hours, lnaHours };
}
