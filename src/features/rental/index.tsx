import PageHeader from "../../common/components/page-header";
import type { PageableDto, Rental } from "../../common/types";
import AddEditRental from "./components/addEditRental";
import RentalCard from "./components/rentalCard";
import useRental from "./useRentals";

const RentalsComponent = () => {
  const {
    data,
    isRentalModalOpen,
    setRentalModalOpen,
    selectedRental,
    setSelectedRental,
    handleDeleteRental,
    searchTerm,
    setSearchTerm,
    infiniteScroll,
    useInView,
  } = useRental();

  const handleAddClick = () => {
    setSelectedRental(undefined);
    setRentalModalOpen(true);
  };

  const handleEdit = (rental: Rental) => {
    setSelectedRental(rental);
    setRentalModalOpen(true);
  };

  const content = data?.pages.map((rentals: PageableDto<Rental>) =>
    rentals.content.map((rental: Rental) => (
      <RentalCard
        key={rental.id!}
        rental={rental}
        onEdit={() => {
          handleEdit(rental);
          setRentalModalOpen(true);
        }}
        onDelete={() => handleDeleteRental(rental.id!)}
      />
    ))
  );

  return (
    <>
      <PageHeader
        title="Rentals"
        handleAddClick={handleAddClick}
        addButtonText="Add New Rental"
      />
      {infiniteScroll.isLoading ? (
        <p>Loading...</p>
      ) : (
        <>
          <div className="p-4 flex flex-wrap gap-4">{content}</div>
          {infiniteScroll.isFetchingNextPage && <p>Loading more rentals...</p>}

          {infiniteScroll.error && (
            <p>Error loading rentals: {infiniteScroll.error.message}</p>
          )}

          {!infiniteScroll.hasNextPage && <p>No more rentals to load.</p>}
        </>
      )}
      <AddEditRental
        rentalData={selectedRental}
        isOpen={isRentalModalOpen}
        onClose={() => setRentalModalOpen(false)}
      />
      <div ref={useInView.ref}></div>
    </>
  );
};
export default RentalsComponent;
