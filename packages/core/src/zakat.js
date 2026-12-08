// Standard Nisab weights: 87.48g Gold (7.5 Tola) or 612.36g Silver (52.5 Tola)
export const NISAB_GOLD_GRAMS = 87.48;
export const NISAB_SILVER_GRAMS = 612.36;

/**
 * Calculate Zakat eligibility and 2.5% payable amount.
 */
export function calculateZakat({
  goldGrams = 0,
  silverGrams = 0,
  goldPricePerGram = 0,
  silverPricePerGram = 0,
  cash = 0,
  bankSavings = 0,
  investments = 0,
  businessInventory = 0,
  receivables = 0,
  liabilities = 0,
  nisabStandard = 'silver',
}) {
  const goldValue = Number(goldGrams) * Number(goldPricePerGram);
  const silverValue = Number(silverGrams) * Number(silverPricePerGram);
  const totalAssets =
    goldValue +
    silverValue +
    Number(cash) +
    Number(bankSavings) +
    Number(investments) +
    Number(businessInventory) +
    Number(receivables);

  const totalLiabilities = Number(liabilities);
  const netZakatableWealth = Math.max(0, totalAssets - totalLiabilities);

  const nisabThreshold =
    nisabStandard === 'gold'
      ? NISAB_GOLD_GRAMS * Number(goldPricePerGram)
      : NISAB_SILVER_GRAMS * Number(silverPricePerGram);

  const isEligible = nisabThreshold > 0 && netZakatableWealth >= nisabThreshold;
  const estimatedZakat = isEligible ? Number((netZakatableWealth * 0.025).toFixed(2)) : 0;

  return {
    totalAssets: Number(totalAssets.toFixed(2)),
    totalLiabilities: Number(totalLiabilities.toFixed(2)),
    netZakatableWealth: Number(netZakatableWealth.toFixed(2)),
    nisabThreshold: Number(nisabThreshold.toFixed(2)),
    isEligible,
    estimatedZakat,
  };
}
