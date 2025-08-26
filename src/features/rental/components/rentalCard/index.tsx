import type { Rental } from "../../../../common/types";
import { IMAGES_BASE_URL } from "../../../../config/config";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import CardIdentityIcon from "../../../../assets/svg/CardIdentityIcon.svg";
import DressIcon from "../../../../assets/svg/DressIcon.svg";
import CoinIcon from "../../../../assets/svg/CoinIcon.svg";
import CalendarIcon from "../../../../assets/svg/CalendarIcon.svg";
import DeleteIcon from "../../../../assets/svg/TrashCanIcon.svg";
import EditIcon from "../../../../assets/svg/EditIcon.svg";

interface RentalCardProps {
  rental: Rental;
  onEdit: () => void;
  onDelete: () => void;
}

const RentalCard = ({ rental, onEdit, onDelete }: RentalCardProps) => {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay(), Fade()]);

  if (!rental || !rental.products || !rental.customer) {
    return null;
  }

  return (
    <div className="w-44 h-72 bg-white rounded-2xl relative overflow-hidden shadow-gray-400 shadow-xl">
      <div className="h-5/12 overflow-hidden rounded-b-3xl">
        <div className="embla" ref={emblaRef}>
          <div className="embla__container">
            <div className="embla__slide">
              <img
                src={IMAGES_BASE_URL.concat(rental.products[0].imageUrl!)}
                alt={rental.products[0].name}
                className="w-full object-cover"
              />
            </div>
            <div className="embla__slide">
              <img
                src={IMAGES_BASE_URL.concat(rental.products[1].imageUrl!)}
                alt={rental.products[1].name}
                className="w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="p-2 w-full">
        <span className="font-medium block">{rental.customer.fullName}</span>
        <div className="flex items-center gap-1.5 text-sm font-medium">
          <img src={CardIdentityIcon} className="w-5" />
          {rental.customer.nationalIdentityCard}
        </div>
        <div className="w-[80%] mx-auto my-1 h-px bg-gray-500"></div>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1.5 text-lg font-medium mt-2">
            <img src={DressIcon} className="w-5" /> : {rental.products.length}
          </div>
          <div className="flex items-center gap-0.5 text-lg font-medium mt-2">
            {rental.amount}
            <img src={CoinIcon} className="w-5" />
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-medium my-2">
          <img src={CalendarIcon} className="w-5" />
          <span className="mt-[2.5px]">
            {rental.rentalDate &&
              new Date(rental.rentalDate).toLocaleDateString()}
          </span>
        </div>
        <div className="flex items-center justify-end gap-2 absolute bottom-2 right-2">
          <button
            onClick={onEdit}
            className="p-1.5 bg-indigo-400 hover:bg-indigo-600 rounded-lg transition cursor-pointer"
          >
            <img src={EditIcon} className="w-5" />
          </button>
          <button
            onClick={onDelete}
            className="p-1.5 bg-red-400 hover:bg-red-600 rounded-lg transition cursor-pointer"
          >
            <img src={DeleteIcon} className="w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RentalCard;
