export const formatEtbAmount = (amount: number) =>
  Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export const formatDate = (
  value: string | Date,
  options: Intl.DateTimeFormatOptions = { dateStyle: "medium" },
) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Invalid Date"
    : new Intl.DateTimeFormat("en-ET", options).format(date);
};

export const formatInputDate = (value: Date) => {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, "0");
  const day = String(value.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};
