import TextInput from "../../../../common/components/text-input/TextInput";
import { IMAGES_BASE_URL } from "../../../../config/config";
import {
  useAddEditProduct,
  type AddEditProductProps,
} from "./useAddEditProduct";

const AddEditProduct = ({
  productData,
  isOpen = false,
  onClose,
}: AddEditProductProps) => {
  const {
    formData,
    isEditMode,
    isSaving,
    errors,
    handleInputChange,
    handleFileChange,
    handleSubmit,
  } = useAddEditProduct({ productData, isOpen, onClose });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-11/12 md:w-full max-w-2xl p-6 bg-white rounded-md shadow-md dark:bg-gray-800">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
          {isEditMode ? "Edit Product" : "Add Product"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <TextInput
            labelValue="Name"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            error={errors.name}
          />

          {/* Product Type */}
          <div>
            <label
              htmlFor="type"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => handleInputChange("type", e.target.value)}
              required
              name="type"
              id="type"
              className="w-full px-2.5 py-1.5 mt-1 border rounded-md bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select type</option>
              <option value="TAKCHITA">Takchita</option>
              <option value="QAFTAN">Qaftan</option>
            </select>
            {errors.type && (
              <p className="text-sm text-red-500 mt-1">{errors.type}</p>
            )}
          </div>

          {/* Image */}
          <label>
            <div className="mb-5 w-full h-9 rounded-md border border-gray-300 justify-between items-center inline-flex">
              <h2 className="text-gray-900/40 text-sm font-normal leading-snug pl-4">
                {!formData.imageFile ? (
                  "No Image chosen"
                ) : (
                  <span className="text-black">
                    Selected file: {formData.imageFile.name}
                  </span>
                )}
              </h2>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                hidden
              />
              <div
                className="flex w-28 h-9 px-2 flex-col bg-indigo-600 rounded-r-md shadow text-white text-xs font-semibold leading-4 
                          items-center justify-center cursor-pointer focus:outline-none"
              >
                Choose File
              </div>
            </div>
          </label>

          {formData.imageUrl ? (
            <div className="mt-2">
              <img
                src={IMAGES_BASE_URL.concat(formData.imageUrl)}
                alt="Current"
                className="w-32 h-32 object-cover rounded"
              />
            </div>
          ) : null}

          {/* Buttons */}
          <div className="flex justify-end space-x-4 pt-4">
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
                ? "Update Product"
                : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditProduct;
