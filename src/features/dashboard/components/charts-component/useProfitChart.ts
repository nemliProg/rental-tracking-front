import { useState } from "react";
import {
  useMonthlyProfit,
  useMonthlyRentalsCount,
} from "../../dashboardQueries";
import { stringifyMonthObject } from "./helper";

export const useProfitChart = () => {
  // Get current date
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1; // Months are 0-indexed in JS (0-11)
  const currentYear = currentDate.getFullYear();

  // Calculate one year back
  const oneYearAgo = new Date(currentDate);
  oneYearAgo.setFullYear(currentYear - 1);
  const oneYearAgoMonth = oneYearAgo.getMonth() + 1;
  const oneYearAgoYear = oneYearAgo.getFullYear();

  const [selectedStartMonthData, setSelectedStartMonthData] = useState<{
    month: number;
    year: number;
  }>({
    month: oneYearAgoMonth,
    year: oneYearAgoYear,
  });

  const [selectedEndMonthData, setSelectedEndMonthData] = useState<{
    month: number;
    year: number;
  }>({
    month: currentMonth,
    year: currentYear,
  });
  const [isStartMonthPickerOpen, setIsStartMonthPickerOpen] = useState(false);
  const [isEndMonthPickerOpen, setIsEndMonthPickerOpen] = useState(false);

  const {
    data: profit,
    isLoading: profitIsLoading,
    error: profitError,
  } = useMonthlyProfit(
    stringifyMonthObject(selectedStartMonthData),
    stringifyMonthObject(selectedEndMonthData)
  );
  const {
    data: rentalCount,
    isLoading: rentalCountIsLoading,
    error: rentalCountError,
  } = useMonthlyRentalsCount(
    stringifyMonthObject(selectedStartMonthData),
    stringifyMonthObject(selectedEndMonthData)
  );

  return {
    startDate: {
      selectedStartMonthData,
      setSelectedStartMonthData,
      setIsStartMonthPickerOpen,
      isStartMonthPickerOpen,
    },
    endDate: {
      selectedEndMonthData,
      setSelectedEndMonthData,
      isEndMonthPickerOpen,
      setIsEndMonthPickerOpen,
    },
    monthlyProfit: {
      data: profit,
      isLoading: profitIsLoading,
      error: profitError,
    },
    monthlyRentalCount: {
      data: rentalCount,
      isLoading: rentalCountIsLoading,
      error: rentalCountError,
    },
  };
};
