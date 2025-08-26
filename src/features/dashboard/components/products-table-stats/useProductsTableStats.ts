import { useEffect, useState } from "react";
import {
  useProductsStatsQuery,
  type ProductStats,
} from "../../dashboardQueries";

export const useProductsTableStats = () => {
  const [orderBy, setOrderBy] = useState<"totalRevenue" | "rentalCount">(
    "totalRevenue"
  );
  const [productStatState, setProductStatState] = useState<ProductStats[]>();
  const { data: productStats, isLoading } = useProductsStatsQuery(orderBy);

  const toggleOrderBy = () => {
    setOrderBy((prev) =>
      prev === "totalRevenue" ? "rentalCount" : "totalRevenue"
    );
  };

  useEffect(() => {
    if (!productStats) return;

    const filledStats = [...productStats];
    const emptyCount = 5 - filledStats.length;

    for (let i = 0; i < emptyCount; i++) {
      filledStats.push({
        id: 0,
        name: "---",
        totalRevenue: 0,
        rentalCount: 0,
        type: "---",
      });
    }

    setProductStatState(filledStats);
  }, [productStats]);

  return {
    productStats: productStatState,
    isLoading,
    orderBy,
    toggleOrderBy,
    columns: [
      { key: "name", header: "Name" },
      { key: "type", header: "Type" },
      { key: "totalRevenue", header: "Total Revenue" },
      { key: "rentalCount", header: "Rental Count" },
    ],
  };
};
