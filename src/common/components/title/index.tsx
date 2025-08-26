interface TitleProps {
  title: string;
}

const Title = ({ title }: TitleProps) => {
  return (
    <div className="flex items-center gap-x-3">
      <h2 className="text-lg font-medium text-gray-800 dark:text-white">
        {title}
      </h2>
    </div>
  );
};

export default Title;
