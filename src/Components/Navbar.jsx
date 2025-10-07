import React from 'react';
import { Link } from 'react-router';

const Navbar = () => {
    return (
      <div className='className=" bg-blue-600 text-white p-4 flex justify-between'>
           <nav className=" container mx-auto flex justify-between items-center
           ]\
           ">
      <Link to="/" className="font-bold">📚 BookReview</Link>
      <div className="space-x-4">

            <Link to="/">Home</Link>
            <Link to="/add-book">Add Book</Link>
            <Link to="/profile">Profile</Link>
            <button  className="bg-red-500 px-3 py-1 rounded">
              Logout
            </button>
         
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
       
      
      </div>
    </nav>
      </div>
    );
};

export default Navbar;