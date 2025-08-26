import { useCallback, useMemo } from "react";
import type {
  AddEditRentalProps,
  CustomerSelectOptionType,
  ProductSelectOptionType,
} from "../../types";
import { useRentalFormState } from "./useAddEditRentalHookParts/useRentalFormState";
import {
  mapFormToDTO,
  useRentalMutations,
} from "./useAddEditRentalHookParts/useRentalMutations";
import { useRentalValidation } from "./useAddEditRentalHookParts/useRentalValidation";
import { useProductDropdown } from "../../../products/productsQueries";
import { useCustomerDropdown } from "../../../customers/customersQueries";
import { IMAGES_BASE_URL } from "../../../../config/config";

export function useAddEditRental({
  rentalData,
  isOpen,
  onClose,
}: AddEditRentalProps) {
  const { data: products, isLoading: productsIsLoading } = useProductDropdown();
  const { data: customers, isLoading: customersIsLoading } =
    useCustomerDropdown();
  const productOptions = useMemo<ProductSelectOptionType[]>(() => {
    if (!products) return [];
    return products.map((product) => ({
      value: product.id!.toString(),
      label: product.name,
      imageUrl: IMAGES_BASE_URL.concat(product.imageUrl),
    }));
  }, [products]);
  const customerOptions = useMemo<CustomerSelectOptionType[]>(() => {
    if (!customers) return [];
    return customers.map((customer) => ({
      value: customer.nationalIdentityCard,
      label: customer.fullName,
    }));
  }, [customers]);

  const {
    formData,
    handleInputChange,
    handleProductChange,
    removeProduct,
    handleCustomerChange,
    handleRentalPriceChange,
  } = useRentalFormState(rentalData, isOpen);
  const { errors, validate } = useRentalValidation(formData);
  const { submit, isPending } = useRentalMutations(rentalData, onClose);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      console.log(formData, "Form Data on submit");
      e.preventDefault();
      console.log(validate(), "Validation result");
      if (!validate()) return;
      await submit(mapFormToDTO(formData));
    },
    [formData, validate, submit]
  );

  const CustomMultiValueLabel = ({ data }: any) => (
    <div className="flex items-center truncate max-w-16">
      <img
        src={`${data.imageUrl}`}
        alt={data.label}
        style={{ width: 20, height: 20, marginRight: 8 }}
      />
      {data.label}
    </div>
  );

  return {
    formData,
    errors,
    isEditMode: Boolean(rentalData?.id),
    isSaving: isPending,
    handleInputChange,
    handleSubmit,
    handleProductChange,
    handleCustomerChange,
    removeProduct,
    handleRentalPriceChange,
    productsDropdown: {
      CustomMultiValueLabel,
      dropdownData: productOptions,
      isLoading: productsIsLoading,
    },
    customersDropdown: {
      dropdownData: customerOptions,
      isLoading: customersIsLoading,
    },
  };
}
