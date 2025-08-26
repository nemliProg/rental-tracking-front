import { type ChangeEventHandler } from "react";

type Props = {
  labelValue: string;
  value: string;
  onChange: ChangeEventHandler<HTMLInputElement> | undefined;
  error: string;
};

const TextInput = ({ labelValue, value, onChange, error }: Props) => {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {labelValue}
      </label>
      <input
        type="text"
        value={value}
        onChange={onChange}
        name={labelValue}
        id={labelValue}
        className="block w-full rounded-md border border-gray-300 bg-white px-2.5 py-2 text-sm text-gray-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default TextInput;
