import { useState } from "react";
import type { Customer } from "../../common/types";
import {
  useCustomersQuery,
  useDeleteCustomerMutation,
} from "./customersQueries";
import { useDebounce } from "use-debounce";

const useCustomers = () => {
  const [isCustomerModalOpen, setCustomerModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<
    Customer | undefined
  >(undefined);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [debouncedSearchTerm] = useDebounce(searchTerm, 500);
  const {
    data: customers,
    // isLoading,
    // isError,
    // error,
    // refetch,
    // isFetching,
  } = useCustomersQuery(debouncedSearchTerm, currentPage, 10);

  const deleteCustomerMutation = useDeleteCustomerMutation();
  const columns = [
    { key: "fullName", header: "Full Name", sortable: true },
    {
      key: "nationalIdentityCard",
      header: "National Identity Card Number",
      sortable: true,
    },
  ];

  const handleDeleteCustomer = async (customer: Customer) => {
    try {
      await deleteCustomerMutation.mutateAsync(customer.nationalIdentityCard);
    } catch (error) {
      console.error("Error Deleting Customer:", error);
    }
  };

  return {
    customers: customers?.content ?? [],
    customersLength: customers?.totalElements ?? 0,
    isCustomerModalOpen,
    setCustomerModalOpen,
    selectedCustomer,
    setSelectedCustomer,
    currentPage,
    setCurrentPage,
    totalPages: customers?.totalPages ?? 0,
    columns,
    handleDeleteCustomer,
  };
};

export default useCustomers;
