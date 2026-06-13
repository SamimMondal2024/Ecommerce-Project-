import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white px-10 py-4 flex justify-between items-center">

      <h1 className="text-2xl font-bold text-green-400">
        MY SHOP
      </h1>

      {/* Center Links */}
      <div className="flex gap-8">
        <Link to="/" className="hover:text-green-400">
          Home
        </Link>
        <Link to="/products" className="hover:text-green-400">
          Products
        </Link>
        <Link to="/about" className="hover:text-green-400">
          About
        </Link>
        <Link to="/contact" className="hover:text-green-400">
          Contact
        </Link>
      </div>

      {/* Right Buttons */}
      <div className="flex gap-4">
        <button className="bg-blue-500 px-4 py-1 rounded-lg">
          Login
        </button>
        <button className="bg-gray-600 px-4 py-1 rounded-lg">
          Register
        </button>
      </div>

    </nav>
  );
};

export default Navbar;
