import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import type { PageableDto, Rental } from "../../common/types";
import { axiosInstance } from "../../config/axios.config";
import type { RentalRequestDTO } from "./types";

export const useRentalsQuery = (searchTerm: string, size: number) => {
  return useInfiniteQuery<PageableDto<Rental>, Error>({
    queryKey: ["rentals", searchTerm],
    queryFn: async ({ pageParam = 0 }): Promise<PageableDto<Rental>> => {
      const response = await axiosInstance.get("/rentals/search", {
        params: {
          keyword: searchTerm,
          page: pageParam,
          size: size,
        },
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      return !lastPage.last
        ? allPages.length // Next page index
        : undefined; // No more pages
    },
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    retry: 2,
  });
};

//
// Create a Rental
//
const createRental = async (rental: RentalRequestDTO) => {
  const response = await axiosInstance.post("/rentals", rental);
  return response.data;
};

export const useCreateRentalMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createRental,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["rentals"] });
    },
    onError: (error) => {
      console.error("❌ Failed to create rental:", error);
    },
  });
};

//
// Update a Rental
//
const updateRental = async (rental: RentalRequestDTO & { id: number }) => {
  const response = await axiosInstance.put(`/rentals/${rental.id}`, rental);
  return response.data;
};

export const useUpdateRentalMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateRental,
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["rentals"] });
      queryClient.setQueryData(["rental", variables.id], data);
    },
    onError: (error) => {
      console.error("❌ Failed to update rental:", error);
    },
  });
};

//
// Delete a Rental
//
const deleteRental = async (rentalId: number): Promise<void> => {
  await axiosInstance.delete(`/rentals/${rentalId}`);
};

export const useDeleteRentalMutation = () => {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationFn: deleteRental,
    onSuccess: (_, rentalId) => {
      queryClient.invalidateQueries({ queryKey: ["rentals"] });
      queryClient.removeQueries({ queryKey: ["rental", rentalId] });
    },
    onError: (error) => {
      console.error("Failed to delete Rental:", error);
      throw error;
    },
  });
};
