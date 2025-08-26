import { useEffect, useState } from "react";
import {
  useCustomersStatsQuery,
  type CustomerStats,
} from "../../dashboardQueries";

export const useCustomersTableStats = () => {
  const [orderBy, setOrderBy] = useState<"totalRevenue" | "rentalCount">(
    "totalRevenue"
  );
  const [customerStatState, setCustomerStatState] = useState<CustomerStats[]>();
  const { data: customerStats, isLoading } = useCustomersStatsQuery(orderBy);

  const toggleOrderBy = () => {
    setOrderBy((prev) =>
      prev === "totalRevenue" ? "rentalCount" : "totalRevenue"
    );
  };

  useEffect(() => {
    if (!customerStats) return;

    const filledStats = [...customerStats];
    const emptyCount = 5 - filledStats.length;

    for (let i = 0; i < emptyCount; i++) {
      filledStats.push({
        nationalIdentityCard: "---",
        fullName: "---",
        totalRevenue: 0,
        rentalCount: 0,
      });
    }

    setCustomerStatState(filledStats);
  }, [customerStats]);

  return {
    customerStats: customerStatState,
    isLoading,
    orderBy,
    toggleOrderBy,
    columns: [
      { key: "nationalIdentityCard", header: "National Identity Card" },
      { key: "fullName", header: "Full Name" },
      { key: "totalRevenue", header: "Total Revenue" },
      { key: "rentalCount", header: "Rental Count" },
    ],
  };
};
