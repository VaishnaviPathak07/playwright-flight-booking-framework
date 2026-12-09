export function getLowestPrice(prices: string[]) {

  const numericPrices = prices.map(price =>
    parseFloat(
      price.replace(/[^0-9.]/g, '')
    )
  );

  return Math.min(...numericPrices);
}