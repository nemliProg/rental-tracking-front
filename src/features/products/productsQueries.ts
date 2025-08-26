import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Product, PageableDto } from "../../common/types";
import { axiosInstance } from "../../config/axios.config";

export interface ProductDropdownItem {
  id: number;
  name: string;
  imageUrl: string;
}

const fetchProducts = async (
  keyword?: string,
  page?: number,
  size?: number
): Promise<PageableDto<Product>> => {
  const response = await axiosInstance.get("/products/search", {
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

export const useProductsQuery = (
  searchTerm: string,
  page: number,
  size: number = 10
) => {
  return useQuery<PageableDto<Product>, Error>({
    queryKey: ["products", searchTerm, page, size],
    queryFn: () => fetchProducts(searchTerm, page, size),
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};
// delete a product

const deleteProduct = async (productId: number): Promise<void> => {
  await axiosInstance.delete(`/products/${productId}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};

export const useDeleteProductMutation = () => {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationFn: deleteProduct,
    onSuccess: (_, ProductId) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.removeQueries({ queryKey: ["product", ProductId] });
    },
    onError: (error: Error) => {
      console.error("Failed to delete Product:", error);
      // You might want to throw the error to handle it in the component
      throw error;
    },
  });
};

// Craete a new product
export const createProduct = async (product: {
  name: string;
  type: string;
  imageFile: File | null;
}) => {
  const formData = new FormData();
  const productDTO = {
    name: product.name,
    type: product.type,
  };
  // The Blob below will have no charset by default.
  const productBlob = new Blob([JSON.stringify(productDTO)], {
    type: "application/json",
  });
  formData.append("product", productBlob);

  if (product.imageFile) {
    formData.append("imageFile", product.imageFile);
  }

  const response = await axiosInstance.post("/products", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const useCreateProductMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createProduct,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (error) => {
      console.error("❌ Failed to create product:", error);
    },
  });
};

// Update an existing product

// Update an existing product
export const updateProduct = async (product: {
  id: number;
  name: string;
  type: "TAKCHITA" | "QAFTAN";
  imageFile?: File | null;
}) => {
  const formData = new FormData();

  const productDTO = {
    name: product.name,
    type: product.type,
  };

  const productBlob = new Blob([JSON.stringify(productDTO)], {
    type: "application/json",
  });

  formData.append("product", productBlob);

  if (product.imageFile) {
    formData.append("imageFile", product.imageFile);
  }

  const response = await axiosInstance.put(
    `/products/${product.id}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const useUpdateProductMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProduct,
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.setQueryData(["product", variables.id], data);
    },
    onError: (error) => {
      console.error("❌ Failed to update product:", error);
    },
  });
};

export const fetchProductDropdown = async (): Promise<
  ProductDropdownItem[]
> => {
  const response = await axiosInstance.get<ProductDropdownItem[]>(
    "/products/dropdown"
  );
  return response.data;
};

export const useProductDropdown = () => {
  return useQuery({
    queryKey: ["productDropdown"],
    queryFn: fetchProductDropdown,
    staleTime: 1000 * 60 * 10, // 10 minutes (adjust as needed)
  });
};
