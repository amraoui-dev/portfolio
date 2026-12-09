import { Link, Outlet } from "react-router";

const Navbar = () => {
  return (
    <>
      <div className="h-12 fixed w-full top-0 glass border-b border-base-content/10 px-4 z-100">
        <div className="flex items-center h-full">
          <Link to="/" className="text-xl tracking-tight font-mono">
            mineUI
          </Link>
        </div>
      </div>
      <Outlet />
    </>
  );
};
export default Navbar;
