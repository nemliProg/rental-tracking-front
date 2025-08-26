type Customer = {
  nationalIdentityCard: string;
  fullName: string;
};
type Product = {
  id?: number;
  name: string;
  type: "TAKCHITA" | "QAFTAN";
  rentalPrice?: number;
  imageUrl?: string;
  imageFile?: File | null;
};

type Rental = {
  id?: number;
  rentalDate?: string;
  rentalStartDate: string;
  rentalReturnDate: string;
  amount: number;
  products?: Product[];
  customer?: Customer;
};

interface PageableDto<T> {
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  content: T[];
  last: boolean;
  first: boolean;
  numberOfElements: number;
  empty: boolean;
}

interface YearMonth {
  month: number;
  year: number;
}

export type { Customer, Product, Rental, PageableDto, YearMonth };
