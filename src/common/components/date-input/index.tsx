import { type ChangeEventHandler } from "react";

type Props = {
  labelValue: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement> | undefined;
  error: string | undefined;
};

const DateInput = ({ labelValue, value, onChange, error }: Props) => {
  return (
    <div className="w-full">
      {" "}
      {/* Removed max-w-sm */}
      <label
        htmlFor={labelValue}
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {labelValue}
      </label>
      <input
        type="date"
        value={value}
        onChange={onChange}
        id={labelValue}
        name={labelValue}
        className="block w-full rounded-md border border-gray-300 bg-white px-2.5 py-2 text-sm text-gray-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default DateInput;
