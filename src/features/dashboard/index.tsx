import CustomersTableStats from "./components/customers-table-stats";
import ProductsTableStats from "./components/products-table-stats";
import ChartsComponent from "./components/charts-component";

const DashboardComponent = () => {
  return (
    <>
      <div className="container mx-auto p-2 pt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-md bg-white p-4">
          <ProductsTableStats />
        </div>
        <div className="rounded-md bg-white p-4">
          <CustomersTableStats />
        </div>
        <div className="rounded-md bg-white p-4 hidden lg:grid lg:col-span-2">
          <ChartsComponent />
        </div>
      </div>
    </>
  );
};

export default DashboardComponent;
