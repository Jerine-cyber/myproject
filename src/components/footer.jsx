import React from 'react';

const Footer = () => {
  return (
    <footer className='bg-gray-900 text-white text-center py-6 mt-6'>
      <p>© 2023 Your Company. All rights reserved.</p>
      <div className='flex justify-center space-x-2 mt-4'>
        <a href="#" className='text-blue-400 hover:text-blue-600'>Facebook</a>
        <a href="#" className='text-blue-400 hover:text-blue-600'>Twitter</a>
        <a href="#" className='text-blue-400 hover:text-blue-600'>LinkedIn</a>
      </div>
    </footer>
  );
};

export default Footer;
