import type { Rental } from "../../common/types";

export type ProductSelectOptionType = {
  value: string;
  label: string;
  imageUrl: string;
  rentalPrice?: number;
};

export type CustomerSelectOptionType = {
  value: string;
  label: string;
};

export interface AddEditRentalProps {
  rentalData?: Rental;
  isOpen?: boolean;
  onClose?: () => void;
}

export interface ProductIdWithRentalPriceDTO {
  id: string;
  rentalPrice: number;
  name?: string;
}

export interface RentalRequestDTO {
  rentalDate: string; // e.g. "2025-07-11"
  rentalStartDate: string;
  rentalReturnDate: string;
  customerId: string;
  products: ProductIdWithRentalPriceDTO[];
}
