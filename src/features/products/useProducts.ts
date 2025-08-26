import { useState } from "react";
import type { Product } from "../../common/types";
import { useProductsQuery, useDeleteProductMutation } from "./productsQueries";
import { useDebounce } from "use-debounce";

const useProducts = () => {
  const [isProductModalOpen, setProductModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(
    undefined
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [debouncedSearchTerm] = useDebounce(searchTerm, 500);
  const {
    data: products,
    // isLoading,
    // isError,
    // error,
    // refetch,
    // isFetching,
  } = useProductsQuery(debouncedSearchTerm, currentPage, 10);

  const deleteProductMutation = useDeleteProductMutation();
  const columns = [
    { key: "name", header: "Name" },
    { key: "type", header: "Type" },
    { key: "imageUrl", header: "Image" },
  ];

  const handleDeleteProduct = async (product: Product) => {
    try {
      await deleteProductMutation.mutateAsync(product.id!);
    } catch (error) {
      console.error("Error Deleting Product:", error);
    }
  };

  return {
    products: products?.content ?? [],
    productsLength: products?.totalElements ?? 0,
    isProductModalOpen,
    setProductModalOpen,
    selectedProduct,
    setSelectedProduct,
    currentPage,
    setCurrentPage,
    totalPages: products?.totalPages ?? 0,
    columns,
    handleDeleteProduct,
  };
};

export default useProducts;
