import TextInput from "../../../../common/components/text-input/TextInput";
import {
  useAddEditCustomer,
  type AddEditCustomerProps,
} from "./useAddEditCustomer";

const AddEditCustomer = ({
  customerData,
  isOpen = false,
  onClose,
}: AddEditCustomerProps) => {
  const {
    formData,
    isEditMode,
    isSaving,
    handleInputChange,
    handleSubmit,
    errors,
  } = useAddEditCustomer({ customerData, isOpen, onClose });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-11/12 md:w-full max-w-2xl p-6 bg-white rounded-md shadow-md dark:bg-gray-800">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
          {customerData ? "Edit Customer" : "Add Customer"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <TextInput
            labelValue="Full Name"
            value={formData.fullName}
            onChange={(e) => handleInputChange("fullName", e.target.value)}
            error={errors.fullName}
          />
          <TextInput
            labelValue="National Identity Card"
            value={formData.nationalIdentityCard}
            onChange={(e) =>
              handleInputChange("nationalIdentityCard", e.target.value)
            }
            error={errors.nationalIdentityCard}
          />
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              {isSaving ? "Saving..." : isEditMode ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditCustomer;
