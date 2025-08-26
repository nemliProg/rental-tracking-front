import Table from "../../common/components/crud-table/index";
import PageHeader from "../../common/components/page-header";
import Pagination from "../../common/components/pagination/pagination";
import type { Customer } from "../../common/types";
import AddEditCustomer from "./components/addEditCustomer";
import useCustomers from "./useCustomers";

const CustomersComponent = () => {
  const {
    customers,
    customersLength,
    isCustomerModalOpen,
    setCustomerModalOpen,
    selectedCustomer,
    setSelectedCustomer,
    currentPage,
    setCurrentPage,
    totalPages,
    columns,
    handleDeleteCustomer,
  } = useCustomers();

  const handleAddClick = () => {
    setSelectedCustomer(undefined);
    setCustomerModalOpen(true);
  };

  // Handlers
  const handleEdit = (customer: Customer) => {
    setSelectedCustomer(customer);
    setCustomerModalOpen(true);
  };

  return (
    <>
      <PageHeader
        title="Customers"
        handleAddClick={handleAddClick}
        addButtonText="Add New Customer"
      />
      <Table
        data={customers}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDeleteCustomer}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        className="mt-2"
      />
      <AddEditCustomer
        customerData={selectedCustomer}
        isOpen={isCustomerModalOpen}
        onClose={() => setCustomerModalOpen(false)}
      />
    </>
  );
};

export default CustomersComponent;
