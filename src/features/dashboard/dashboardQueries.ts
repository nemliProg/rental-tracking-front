import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "../../config/axios.config";

export interface ProductStats {
  id: number;
  name: string;
  type: "TAKCHITA" | "QAFTAN" | "---";
  totalRevenue: number;
  rentalCount: number;
}

export interface CustomerStats {
  nationalIdentityCard: string;
  fullName: string;
  totalRevenue: number;
  rentalCount: number;
}

export interface MonthlyStat {
  date: string;
  value: number;
}

const fetchMonthlyRentalsCount = async (
  start?: string,
  end?: string
): Promise<MonthlyStat[]> => {
  const response = await axiosInstance.get(`/stats/chart/rentals`, {
    params: {
      start,
      end,
    },
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.data;
};

const fetchMonthlyProfit = async (
  start?: string,
  end?: string
): Promise<MonthlyStat[]> => {
  const response = await axiosInstance.get(`/stats/chart/profit`, {
    params: {
      start,
      end,
    },
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.data;
};

export const useMonthlyRentalsCount = (start?: string, end?: string) =>
  useQuery<MonthlyStat[]>({
    queryKey: ["monthly-rentals-count", start, end],
    queryFn: () => fetchMonthlyRentalsCount(start, end),
    staleTime: 1000 * 60 * 5, // optional: 5 minutes
  });

export const useMonthlyProfit = (start?: string, end?: string) =>
  useQuery<MonthlyStat[]>({
    queryKey: ["monthly-profit", start, end],
    queryFn: () => fetchMonthlyProfit(start, end),
    staleTime: 1000 * 60 * 5,
  });

const fetchProductsStats = async (
  orderBy?: "totalRevenue" | "rentalCount"
): Promise<ProductStats[]> => {
  const response = await axiosInstance.get(`/products/products-stats`, {
    params: {
      orderBy: orderBy || "totalRevenue",
    },
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.data;
};

export const useProductsStatsQuery = (
  orderBy: "totalRevenue" | "rentalCount" = "totalRevenue"
) => {
  return useQuery<ProductStats[], Error>({
    queryKey: ["products-stats", orderBy],
    queryFn: () => fetchProductsStats(orderBy),
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};

const fetchCustomersStats = async (
  orderBy?: "totalRevenue" | "rentalCount"
): Promise<CustomerStats[]> => {
  const response = await axiosInstance.get(`/customers/customers-stats`, {
    params: {
      orderBy: orderBy || "totalRevenue",
    },
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.data;
};

export const useCustomersStatsQuery = (
  orderBy: "totalRevenue" | "rentalCount" = "totalRevenue"
) => {
  return useQuery<CustomerStats[], Error>({
    queryKey: ["customers-stats", orderBy],
    queryFn: () => fetchCustomersStats(orderBy),
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};
