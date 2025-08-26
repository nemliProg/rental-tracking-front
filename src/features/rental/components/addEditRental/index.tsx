import Select, { type StylesConfig } from "react-select";
import deleteIcon from "../../../../assets/svg/deleteIcon.svg";
import type {
  AddEditRentalProps,
  CustomerSelectOptionType,
  ProductSelectOptionType,
} from "../../types";
import { useAddEditRental } from "./useAddEditRentalHook";
import DateInput from "../../../../common/components/date-input";

const AddEditRental = ({
  rentalData,
  isOpen = false,
  onClose,
}: AddEditRentalProps) => {
  const {
    formData,
    errors,
    isEditMode,
    isSaving,
    handleInputChange,
    handleSubmit,
    productsDropdown,
    customersDropdown,
    handleProductChange,
    handleCustomerChange,
    removeProduct,
    handleRentalPriceChange,
  } = useAddEditRental({ rentalData, isOpen, onClose });

  const customStyles: StylesConfig<ProductSelectOptionType, true> = {
    container: (base) => ({
      ...base,
      width: "100%",
    }),
    control: (base) => ({
      ...base,
      flexWrap: "nowrap", // always stay on one line
    }),
    valueContainer: (base) => ({
      ...base,
      display: "flex",
      flexWrap: "nowrap",
      overflowX: "scroll", // always show scrollbar
      overflowY: "hidden",
      // Optional: force scrollbar visible on Chrome/Windows
      scrollbarWidth: "thin",
      msOverflowStyle: "auto",
    }),
    multiValue: (base) => ({
      ...base,
      flex: "0 0 auto",
    }),
  };
  const customStylesCustomerSelect: StylesConfig<
    CustomerSelectOptionType,
    false
  > = {
    container: (base) => ({
      ...base,
      width: "100%",
    }),
    valueContainer: (base) => ({
      ...base,
      fontSize: "12px",
    }),
    option: (base) => ({
      ...base,
      fontSize: "12px",
    }),
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-11/12 md:w-full max-w-2xl py-6 px-4 bg-white rounded-md shadow-md dark:bg-gray-800">
        <h2 className="text-xl font-semibold mb-2.5 text-gray-800 dark:text-white">
          {isEditMode ? "Edit Rental" : "Add Rental"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-2.5 grid-cols-1 lg:grid-cols-2">
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Customer
                  </label>
                  <Select<CustomerSelectOptionType, false>
                    options={customersDropdown.dropdownData}
                    isMulti={false}
                    isLoading={customersDropdown.isLoading}
                    value={formData.customer}
                    onChange={handleCustomerChange}
                    styles={customStylesCustomerSelect}
                  />
                </div>
                <DateInput
                  labelValue={"rental Date"}
                  value={formData.rentalDate}
                  onChange={(e) =>
                    handleInputChange("rentalDate", e.target.value)
                  }
                  error={errors.rentalDate}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                <DateInput
                  labelValue={"Start Date"}
                  value={formData.rentalStartDate}
                  onChange={(e) =>
                    handleInputChange("rentalStartDate", e.target.value)
                  }
                  error={errors.rentalStartDate}
                />
                <DateInput
                  labelValue={"Return Date"}
                  value={formData.rentalReturnDate}
                  onChange={(e) =>
                    handleInputChange("rentalReturnDate", e.target.value)
                  }
                  error={errors.rentalReturnDate}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                  Products
                </label>
                <Select<ProductSelectOptionType, true>
                  isMulti
                  classNames={{
                    valueContainer: () =>
                      "flex flex-wrap gap-1 overflow-x-scroll overflow-y-hidden",
                    multiValue: () =>
                      "bg-indigo-100 text-indigo-800 rounded-full flex items-center text-xs px-1.5 py-0.5",
                    multiValueLabel: () => "px-1",
                    multiValueRemove: () =>
                      "text-indigo-600 hover:bg-indigo-200 rounded-full p-0.5 ml-0.5",
                    input: () => "text-sm p-0 m-0",
                    placeholder: () => "text-gray-500",
                    dropdownIndicator: () =>
                      "text-gray-400 hover:text-gray-600 p-0",
                    clearIndicator: () =>
                      "text-gray-200 hover:text-gray-600 p-0",
                    menu: () =>
                      "bg-white border border-gray-300 rounded-md mt-1 text-sm",
                  }}
                  options={productsDropdown.dropdownData}
                  value={formData.products}
                  onChange={handleProductChange}
                  isLoading={productsDropdown.isLoading}
                  closeMenuOnSelect={false}
                  components={{
                    MultiValueLabel: productsDropdown.CustomMultiValueLabel,
                  }}
                  formatOptionLabel={(option) => (
                    <div className="flex items-center space-x-2">
                      <img
                        src={option.imageUrl}
                        alt={option.label}
                        className="h-10 w-10 rounded-xs object-cover flex-shrink-0"
                      />
                      <span className="text-gray-900 truncate">
                        {option.label}
                      </span>
                    </div>
                  )}
                  styles={customStyles}
                />
                {errors.products && (
                  <p className="text-red-500 text-sm">{errors.products}</p>
                )}
              </div>
            </div>
            <div
              className="p-2 flex flex-wrap gap-1.5 overflow-y-scroll [&::-webkit-scrollbar]:w-1
                [&::-webkit-scrollbar-track]:rounded-full
                [&::-webkit-scrollbar-track]:bg-gray-100
                [&::-webkit-scrollbar-thumb]:rounded-full
                [&::-webkit-scrollbar-thumb]:bg-gray-300"
            >
              {formData?.products?.map((p, index) => {
                const priceError = errors[`products.${index}.rentalPrice`];
                return (
                  <div
                    key={p.value}
                    className="h-30 w-22 relative overflow-hidden rounded-md bg-blue-900"
                  >
                    <div className="h-full p-0 mb-2 overflow-hidden">
                      <img
                        src={`${p.imageUrl}`}
                        alt={p.label}
                        className="w-full min-w-full min-h-full"
                      />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-indigo-600/40 p-1.5">
                      <div className="relative w-full max-w-sm">
                        <p className=" text-xs text-white font-bold">
                          {p.label}
                        </p>
                        <input
                          type="number"
                          placeholder="150"
                          value={p.rentalPrice ?? ""}
                          onChange={(e) => {
                            handleRentalPriceChange(
                              index,
                              Number(e.target.value)
                            );
                          }}
                          className="block text-xs rounded-lg border border-gray-300 bg-white py-1 w-3/4 p-1.5 text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>
                      {priceError && (
                        <p className="text-red-500 text-xs mt-1">
                          {priceError}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      className="absolute top-2 right-2 bg-red-200 h-6 w-6 rounded-sm flex justify-center items-center cursor-pointer"
                      onClick={() => removeProduct(p.value)}
                    >
                      <img src={deleteIcon} alt="remove product" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          {/* Buttons */}
          <div className="flex justify-end pt-4 space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-70"
              disabled={isSaving}
            >
              {isSaving
                ? "Saving..."
                : isEditMode
                ? "Update Rental"
                : "Add Rental"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditRental;
