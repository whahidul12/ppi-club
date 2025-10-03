import React, { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown relative">
          {/* Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="btn btn-ghost lg:hidden"
          >
            {isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 512 512"
                fill="currentColor"
              >
                <polygon points="400 145.49 366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256 400 145.49" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 512 512"
                fill="currentColor"
              >
                <path d="M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z" />
              </svg>
            )}
          </button>

          {/* Dropdown Menu */}
          {isOpen && (
            <ul className="rounded-box absolute top-full left-0 z-50 mt-3 w-52 border border-gray-200 p-2 shadow-xl">
              <li className="rounded-lg hover:bg-gray-100">
                <a className="block px-4 py-2" onClick={() => setIsOpen(false)}>
                  Item 1
                </a>
              </li>
              <li className="rounded-lg hover:bg-gray-100">
                <a className="block px-4 py-2" onClick={() => setIsOpen(false)}>
                  Item 2
                </a>
              </li>
              <li className="rounded-lg hover:bg-gray-100">
                <a className="block px-4 py-2" onClick={() => setIsOpen(false)}>
                  Item 3
                </a>
              </li>
            </ul>
          )}
        </div>
        <a className="btn btn-ghost text-xl">daisyUI</a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <a>Item 1</a>
          </li>
          <li>
            <a>Item 2</a>
          </li>
          <li>
            <a>Item 3</a>
          </li>
        </ul>
      </div>

      <div className="navbar-end">
        <a className="btn">Button</a>
      </div>
    </div>
  );
};

export default Header;
