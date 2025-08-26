import { useEffect, useState } from "react";
import type {
  CustomerSelectOptionType,
  ProductSelectOptionType,
} from "../../../types";
import type { Rental } from "../../../../../common/types";
import type { ActionMeta, SingleValue } from "react-select";
import { IMAGES_BASE_URL } from "../../../../../config/config";

export type RentalFormData = {
  rentalDate: string;
  rentalStartDate: string;
  rentalReturnDate: string;
  products: ProductSelectOptionType[];
  customer: CustomerSelectOptionType;
};

function initialForm(): RentalFormData {
  return {
    rentalDate: "",
    rentalStartDate: "",
    rentalReturnDate: "",
    products: [],
    customer: customerSelectOption(),
  };
}

export function customerSelectOption(
  value?: string,
  label?: string
): CustomerSelectOptionType {
  return { value: value ?? "", label: label ?? "" };
}

export function useRentalFormState(rentalData?: Rental, isOpen?: boolean) {
  const [formData, setFormData] = useState<RentalFormData>(initialForm());
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (rentalData) {
      console.log(rentalData.products, "Products");
      setFormData({
        rentalDate: rentalData.rentalDate || "",
        rentalStartDate: rentalData.rentalStartDate || "",
        rentalReturnDate: rentalData.rentalReturnDate || "",
        products:
          rentalData.products?.map((p) => {
            return {
              imageUrl: p.imageUrl!.includes("http")
                ? p.imageUrl!
                : IMAGES_BASE_URL.concat(p.imageUrl!),
              label: p.name!,
              value: p.id!.toString(),
              rentalPrice: p.rentalPrice,
            };
          }) || [],
        customer: customerSelectOption(
          rentalData.customer?.nationalIdentityCard,
          rentalData.customer?.fullName
        ),
      });
    } else {
      setFormData({
        rentalDate: "",
        rentalStartDate: "",
        rentalReturnDate: "",
        products: [],
        customer: customerSelectOption(),
      });
    }
    setErrors({});
  }, [rentalData, isOpen]);

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleProductChange = (selected: readonly ProductSelectOptionType[]) =>
    setFormData((prev) => ({
      ...prev,
      products: selected ? [...selected] : [],
    }));

  const handleCustomerChange = (
    selected: SingleValue<CustomerSelectOptionType>,
    _actionMeta: ActionMeta<CustomerSelectOptionType>
  ) => {
    console.log(selected);
    setFormData((prev) => ({
      ...prev,
      customer: selected ?? customerSelectOption(), // fallback if null
    }));
  };

  const removeProduct = (value: string) =>
    setFormData((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.value !== value),
    }));

  const handleRentalPriceChange = (index: number, price: number) => {
    setFormData((prev) => {
      const updatedProducts = [...prev.products];
      updatedProducts[index] = {
        ...updatedProducts[index],
        rentalPrice: price,
      };

      return {
        ...prev,
        products: updatedProducts,
      };
    });
  };

  return {
    formData,
    setFormData,
    errors,
    setErrors,
    handleInputChange,
    handleProductChange,
    handleCustomerChange,
    removeProduct,
    handleRentalPriceChange,
  };
}
