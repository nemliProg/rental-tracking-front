import Table from "../../common/components/crud-table/index";
import PageHeader from "../../common/components/page-header";
import Pagination from "../../common/components/pagination/pagination";
import type { Product } from "../../common/types";
import AddEditProducts from "./components/addEditProduct";
import useProducts from "./useProducts";

const ProductsComponent = () => {
  const {
    products,
    productsLength,
    isProductModalOpen,
    setProductModalOpen,
    selectedProduct,
    setSelectedProduct,
    currentPage,
    setCurrentPage,
    totalPages,
    columns,
    handleDeleteProduct,
  } = useProducts();

  const handleAddClick = () => {
    setSelectedProduct(undefined);
    setProductModalOpen(true);
  };

  // Handlers
  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setProductModalOpen(true);
  };

  return (
    <>
      <PageHeader
        title="Products"
        handleAddClick={handleAddClick}
        addButtonText="Add New Product"
      />
      <Table
        data={products}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDeleteProduct}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        className="mt-2"
      />
      <AddEditProducts
        productData={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={() => setProductModalOpen(false)}
      />
    </>
  );
};

export default ProductsComponent;
