import React from 'react';
import { Menu, X } from 'lucide-react'; // Assuming you use lucide-react or similar icon library
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: 'https://portfolio-sand-two-37.vercel.app/' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="text-2xl font-bold text-indigo-600">
              QueryDesk
            </a>
          </div>

          {/* Desktop Links */}
          <div className="hidden sm:ml-6 sm:flex sm:space-x-8 sm:items-center">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-600 hover:text-indigo-600 transition duration-150"
              >
                {item.name}
              </a>
            ))}
            <Link to={"/auth"} className="px-4 py-2 ml-4 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition duration-150">
              Sign In
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="sm:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-indigo-600"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Content (Transition logic can be added here) */}
      {isOpen && (
        <div className="sm:hidden border-t border-gray-100 pb-3 pt-2">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-indigo-600"
            >
              {item.name}
            </a>
          ))}
         
          <Link to={"/auth"} className="block w-full text-left px-3 py-2 mt-2 text-base font-medium text-white bg-indigo-500 hover:bg-indigo-600 rounded-md mx-3">
           
            Sign In
            </Link>
          
          
        </div>
      )}
    </nav>
  );
};

export default Navbar;