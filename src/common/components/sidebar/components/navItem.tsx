import { Link } from "react-router";

const NavItem = ({
  to,
  icon,
  pathname,
}: {
  to: string;
  icon: React.ReactNode;
  pathname: string;
}) => {
  const isActive = pathname === to;
  return (
    <Link
      to={to}
      className={`flex items-center justify-center transition-colors duration-200 rounded-lg p-2 focus:outline-none 
        ${
          isActive
            ? "bg-gray-200 dark:bg-gray-700 text-blue-600 dark:text-white"
            : "text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
        }`}
    >
      {icon}
    </Link>
  );
};

export default NavItem;
