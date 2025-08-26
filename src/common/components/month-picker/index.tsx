import type { Dispatch } from "react";
import { MonthPicker, MonthInput } from "react-lite-month-picker";

type Props = {
  selected: {
    month: number;
    year: number;
  };
  setSelected: React.Dispatch<
    React.SetStateAction<{
      month: number;
      year: number;
    }>
  >;
  setShowMonthPicker: Dispatch<React.SetStateAction<boolean>>;
  showMonthPicker: boolean;
};

const MonthPickerComponent = ({
  selected,
  setSelected,
  setShowMonthPicker,
  showMonthPicker,
}: Props) => {
  return (
    <div>
      <div className="overflow-hidden h-[42px]">
        <MonthInput
          selected={selected}
          setShowMonthPicker={setShowMonthPicker}
          showMonthPicker={showMonthPicker}
          size="small"
        />
      </div>
      {showMonthPicker ? (
        <MonthPicker
          setIsOpen={setShowMonthPicker}
          selected={selected}
          onChange={setSelected}
          size="small"
        />
      ) : null}
    </div>
  );
};

export default MonthPickerComponent;
