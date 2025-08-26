import { Link } from "react-router";
import logo from "../../../assets/svg/Completed Version.svg";
import { sideBarLogic } from "./sideBarLogic";
import NavItem from "./components/navItem";
export function Sidebar() {
  const { pathname, navLinks } = sideBarLogic();

  return (
    <>
      <aside className="hidden md:flex flex-col items-center w-16 h-screen py-8 overflow-y-auto bg-white">
        <nav className="flex flex-col flex-1 space-y-6 px-1.5">
          <Link to="/dashboard">
            <img className="w-11 h-auto" src={logo} />
          </Link>
          {navLinks.map(({ to, icon }) => (
            <NavItem key={to} to={to} icon={icon} pathname={pathname} />
          ))}
        </nav>
      </aside>
      <aside className="flex md:hidden z-50 py-1.5 h-fit fixed bottom-0 left-0 right-0 items-center overflow-y-auto">
        <nav className="flex flex-1 justify-center px-1.5 gap-3">
          {navLinks.map(({ to, icon }) => (
            <NavItem key={to} to={to} icon={icon} pathname={pathname} />
          ))}
        </nav>
      </aside>
    </>
  );
}
