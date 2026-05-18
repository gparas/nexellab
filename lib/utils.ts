export const formatPrice = (
  value?: number | string,
  currency: string = "EUR",
  locale: string = "el-GR",
) => {
  if (value === null || value === undefined || value === "") {
    return "-";
  }

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(Number(value));
};
