import React from 'react';
import {
  FaHome,
  FaInfoCircle,
  FaServicestack,
  FaEnvelope
} from "react-icons/fa";

const navlink = [
  { name: "Home", icon: <FaHome />, href: "#" },
  { name: "About", icon: <FaInfoCircle />, href: "#" },
  { name: "Service", icon: <FaServicestack />, href: "#" },
  { name: "Contact", icon: <FaEnvelope />, href: "#" }
];

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white">
      <div className="container flex items-center justify-between mx-auto p-4">
        <h1 className="text-2xl font-bold">🚀 My Website</h1>
        <ul className="flex space-x-6">
          {navlink.map((link) => (
            <li key={link.name}>
              <a href={link.href} className='flex items-center gap-1 hover:text-blue-400'>
                {link.icon}
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
