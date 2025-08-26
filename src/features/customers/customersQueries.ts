import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Customer, PageableDto } from "../../common/types";
import { axiosInstance } from "../../config/axios.config";

interface customerResponse {
  nationalIdentityCard: string;
}

export interface CustomerDropdownItem {
  nationalIdentityCard: string;
  fullName: string;
}

const fetchCustomers = async (
  keyword?: string,
  page?: number,
  size?: number
): Promise<PageableDto<Customer>> => {
  const response = await axiosInstance.get("/customers/search", {
    params: {
      keyword,
      page: page ? page - 1 : 0, // Backend expects 0-based index
      size: size || 10, // Default size if not provided
    },
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.data;
};

export const useCustomersQuery = (
  searchTerm: string,
  page: number,
  size: number = 10
) => {
  return useQuery<PageableDto<Customer>, Error>({
    queryKey: ["customers", searchTerm, page, size], // Include params in queryKey
    queryFn: () => fetchCustomers(searchTerm, page, size),
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};
// delete a customer

const deleteCustomer = async (customerId: string): Promise<void> => {
  await axiosInstance.delete(`/customers/${customerId}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const useDeleteCustomerMutation = () => {
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: deleteCustomer,
    onSuccess: (_, CustomerId) => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
      queryClient.removeQueries({ queryKey: ["customer", CustomerId] });
    },
    onError: (error: Error) => {
      console.error("Failed to delete Customer:", error);
      // You might want to throw the error to handle it in the component
      throw error;
    },
  });
};

// Craete a new customer

const createCustomer = async (
  customerData: Customer
): Promise<customerResponse> => {
  const response = await axiosInstance.post("/customers", customerData, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.data;
};

export const useCreateUserMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<customerResponse, Error, Customer>({
    mutationFn: createCustomer,
    onSuccess: () => {
      // Invalidate and refetch users
      queryClient.invalidateQueries({ queryKey: ["customers"] });
    },
    onError: (error: Error) => {
      console.error("Failed to create user:", error);
    },
  });
};

// Update an existing customer

const updateCustomer = async (customerData: Customer): Promise<Customer> => {
  const response = await axiosInstance.put(
    `/customers/${customerData.nationalIdentityCard}`,
    customerData,
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
};

export const useUpdateCustomerMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<Customer, Error, Customer>({
    mutationFn: updateCustomer,
    onSuccess: (updatedCustomer) => {
      // Invalidate and refetch users
      queryClient.invalidateQueries({ queryKey: ["customers"] });
      queryClient.setQueryData(
        ["customer", updatedCustomer.nationalIdentityCard],
        updatedCustomer
      );
    },
    onError: (error: Error) => {
      console.error("Failed to update user:", error);
    },
  });
};

export const fetchCustomerDropdown = async (): Promise<
  CustomerDropdownItem[]
> => {
  const response = await axiosInstance.get<CustomerDropdownItem[]>(
    "/customers/dropdown"
  );
  return response.data;
};

export const useCustomerDropdown = () => {
  return useQuery({
    queryKey: ["customerDropdown"],
    queryFn: fetchCustomerDropdown,
    staleTime: 1000 * 60 * 10, // 10 minutes (adjust as needed)
  });
};
