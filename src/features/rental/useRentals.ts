import { useDebounce } from "use-debounce";
import { useDeleteRentalMutation, useRentalsQuery } from "./rentalQueries";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import type { Rental } from "../../common/types";

const PAGE_SIZE = 4; // Define the number of items per page

const useRentals = () => {
  const [isRentalModalOpen, setRentalModalOpen] = useState(false);
  const [selectedRental, setSelectedRental] = useState<Rental | undefined>(
    undefined
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm] = useDebounce(searchTerm, 500);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    isLoading,
    error,
    status,
  } = useRentalsQuery(debouncedSearchTerm, PAGE_SIZE);

  const { ref, inView } = useInView();

  const deleteRentalMutation = useDeleteRentalMutation();

  const handleDeleteRental = async (rentalId: number) => {
    try {
      await deleteRentalMutation.mutateAsync(rentalId);
    } catch (error) {
      console.error("Error deleting rental:", error);
    }
  };

  useEffect(() => {
    if (inView) {
      fetchNextPage();
    }
  }, [fetchNextPage, inView]);

  return {
    data,
    isRentalModalOpen,
    setRentalModalOpen,
    selectedRental,
    setSelectedRental,
    handleDeleteRental,
    searchTerm,
    setSearchTerm,
    infiniteScroll: {
      fetchNextPage,
      hasNextPage,
      isFetching,
      isFetchingNextPage,
      isLoading,
      error,
      status,
    },
    useInView: {
      ref,
      inView,
    },
  };
};

export default useRentals;
