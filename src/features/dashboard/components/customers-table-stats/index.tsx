import Table from "../../../../common/components/crud-table";
import { useCustomersTableStats } from "./useCustomerTableStats";
import FaSortAmountDown from "../../../../assets/svg/FaSortAmountDown.svg";

const CustomersTableStats = () => {
  const { customerStats, isLoading, columns, orderBy, toggleOrderBy } =
    useCustomersTableStats();

  if (isLoading) {
    return <div className="text-center">Loading...</div>;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Customers Statistics</h2>
        <button
          onClick={toggleOrderBy}
          className="flex gap-2 justify-center items-center text-xs px-2 py-1.5 bg-indigo-600 text-white rounded hover:bg-indigo-400"
        >
          <span className=" font-bold">
            <img src={FaSortAmountDown} className="w-5" />
          </span>
          {orderBy === "totalRevenue" ? "Rental Count" : "Total Revenue"}
        </button>
      </div>
      <Table data={customerStats!} columns={columns} />
    </div>
  );
};

export default CustomersTableStats;
