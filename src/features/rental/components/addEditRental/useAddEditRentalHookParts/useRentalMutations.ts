import type { Rental } from "../../../../../common/types";
import {
  useCreateRentalMutation,
  useUpdateRentalMutation,
} from "../../../rentalQueries";
import type {
  CustomerSelectOptionType,
  ProductSelectOptionType,
  RentalRequestDTO,
} from "../../../types";

export function mapFormToDTO(formData: {
  rentalDate: string;
  rentalStartDate: string;
  rentalReturnDate: string;
  products: ProductSelectOptionType[];
  customer: CustomerSelectOptionType;
}): RentalRequestDTO {
  return {
    rentalDate: formData.rentalDate,
    rentalStartDate: formData.rentalStartDate,
    rentalReturnDate: formData.rentalReturnDate,
    customerId: formData.customer.value,
    products: formData.products.map((p) => ({
      id: p.value,
      rentalPrice: p.rentalPrice!,
    })),
  };
}

export function useRentalMutations(rentalData?: Rental, onClose?: () => void) {
  const create = useCreateRentalMutation();
  const update = useUpdateRentalMutation();
  const isEdit = Boolean(rentalData?.id);

  const submit = async (payload: RentalRequestDTO) => {
    console.log(payload, "Payload for submit");
    if (isEdit && rentalData?.id) {
      await update.mutateAsync({ ...payload, id: rentalData.id });
    } else {
      console.log(payload, "Payload for create");
      await create.mutateAsync(payload);
    }
    onClose?.();
  };

  return { submit, isPending: isEdit ? update.isPending : create.isPending };
}
