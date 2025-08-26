import MonthPickerComponent from "../../../../common/components/month-picker";
import { useProfitChart } from "./useProfitChart";

import LineChart from "./components/LineChart";

const ChartsComponent = () => {
  const { startDate, endDate, monthlyProfit, monthlyRentalCount } =
    useProfitChart();

  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between gap-2 items-center">
        <h2 className="text-xl font-semibold">Charts</h2>
        <div className="w-fit grid grid-cols-1 sm:grid-cols-2 gap-2">
          <MonthPickerComponent
            selected={startDate.selectedStartMonthData}
            setSelected={startDate.setSelectedStartMonthData}
            setShowMonthPicker={startDate.setIsStartMonthPickerOpen}
            showMonthPicker={startDate.isStartMonthPickerOpen}
          />
          <MonthPickerComponent
            selected={endDate.selectedEndMonthData}
            setSelected={endDate.setSelectedEndMonthData}
            setShowMonthPicker={endDate.setIsEndMonthPickerOpen}
            showMonthPicker={endDate.isEndMonthPickerOpen}
          />
        </div>
      </div>
      <div className="bg-white rounded-md p-4 h-fit">
        <div className="grid grid-cols-1 xs:grid-cols-2 gap-8">
          <LineChart
            title="Profit Over Time"
            label="Profit"
            res={monthlyProfit}
          />
          <LineChart
            title="Rentals Count Over Time"
            label="Rentals Count"
            res={monthlyRentalCount}
          />
        </div>
      </div>
    </div>
  );
};

export default ChartsComponent;
