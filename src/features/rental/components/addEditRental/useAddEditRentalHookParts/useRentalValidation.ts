import { useState } from "react";
import type { RentalFormData } from "./useRentalFormState";

export function useRentalValidation(formData: RentalFormData) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.rentalDate) newErrors.rentalDate = "Rental date is required";
    if (!formData.rentalStartDate)
      newErrors.rentalStartDate = "Start date is required";
    if (!formData.rentalReturnDate)
      newErrors.rentalReturnDate = "Return date is required";

    if (!formData.products || formData.products.length === 0) {
      newErrors.products = "At least one product is required";
    } else {
      const hasInvalidPrice = formData.products.some((p) => {
        const price = p.rentalPrice;
        return price == null || price < 100 || price > 1000;
      });

      if (hasInvalidPrice) {
        newErrors.products =
          "Each product must have a rental price between 100 and 1000";
      } else {
        delete newErrors.products;
      }
    }

    if (!formData.customer.value) {
      newErrors.customerId = "Customer is required";
    }
    console.log(newErrors, "Validation errors");
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return { errors, validate };
}
