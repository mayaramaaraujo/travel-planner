export function useFormatCurrency() {
  const locale = navigator.language || "en-US";

  return (value: number, currency: string) =>
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
    }).format(value);
}
