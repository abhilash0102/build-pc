import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaBars,
  FaTimes,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaTachometerAlt,
  FaUserShield,
  FaClipboardList
} from 'react-icons/fa';

const AdminNavbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => setMobileMenuOpen(!isMobileMenuOpen);

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex items-center justify-between fixed top-0 left-0 right-0 z-50 shadow-md">
      {/* Left side - logo and nav links */}
      <div className="flex items-center gap-6 w-full overflow-x-auto">
        {/* Mobile toggle (optional) */}
        <button
          onClick={toggleMobileMenu}
          className="lg:hidden text-2xl focus:outline-none"
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Logo */}
        <Link to="/admin" className="text-xl font-bold whitespace-nowrap">
          Admin Panel
        </Link>

        {/* All nav links - horizontally aligned */}
        <Link to="/admin/dashboard" className="flex items-center gap-1 hover:text-gray-400 whitespace-nowrap">
          <FaTachometerAlt /> Dashboard
        </Link>
        <Link to="/admin/users" className="flex items-center gap-1 hover:text-gray-400 whitespace-nowrap">
          <FaUserShield /> Users
        </Link>
        <Link to="/admin/products" className="flex items-center gap-1 hover:text-gray-400 whitespace-nowrap">
          <FaClipboardList /> Products
        </Link>
        <Link to="/admin/orders" className="flex items-center gap-1 hover:text-gray-400 whitespace-nowrap">
          <FaClipboardList /> Orders
        </Link>
        <Link to="/admin/settings" className="flex items-center gap-1 hover:text-gray-400 whitespace-nowrap">
          <FaCog /> Settings
        </Link>
        <Link to="/logout" className="flex items-center gap-1 text-red-400 hover:text-white whitespace-nowrap">
          <FaSignOutAlt /> Logout
        </Link>
      </div>

      {/* Profile icon on far right */}
      <div className="flex items-center">
        <Link to="/admin/profile" className="hover:text-gray-400">
          <FaUser size={20} />
        </Link>
      </div>
    </nav>
  );
};

export default AdminNavbar;
