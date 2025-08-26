import type { MonthlyStat } from "../../dashboardQueries";

export const formatChartData = (data: MonthlyStat[] = [], locale = "en") => {
  const labels = data.map(({ date }) => {
    const [year, month] = date.split("-");
    const d = new Date(Number(year), Number(month) - 1);
    return new Intl.DateTimeFormat(locale, { month: "short" }).format(d);
  });

  const values = data.map((d) => d.value);
  return { labels, values };
};

export const stringifyMonthObject = (
  monthObject:
    | {
        month: number;
        year: number;
      }
    | undefined
): string | undefined => {
  if (monthObject === undefined) {
    return undefined;
  }

  const { month, year } = monthObject;
  const paddedMonth = month.toString().padStart(2, "0");
  return `${year}-${paddedMonth}`;
};
