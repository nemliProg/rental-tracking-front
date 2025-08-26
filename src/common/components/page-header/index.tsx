import Title from "../title";

interface PageHeaderProps {
  handleAddClick?: () => void;
  title: string;
  addButtonText?: string;
}

const PageHeader = ({
  handleAddClick,
  title,
  addButtonText,
}: PageHeaderProps) => {
  return (
    <div className="flex items-center justify-between mb-0.5 bg-gray-100 p-4 rounded-md sticky top-0 left-0 right-0 z-10">
      <Title title={title} />
      {handleAddClick && addButtonText && (
        <button
          onClick={handleAddClick}
          className="cursor-pointer px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {addButtonText}
        </button>
      )}
    </div>
  );
};

export default PageHeader;
