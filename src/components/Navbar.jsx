import React from 'react';
import { FaSearch, FaComments, FaUserCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom'
import './Navbar.css'; 

const Navbar = ({isLoggedIn}) => {
  return (
    <div className='navbar'>
      <div className='logo'>
        Savor
      </div>

      <div className='right-side'>

        <div className='search'>
          <FaSearch className='icon' />
          <input type='text' placeholder='Search location...' />
        </div>

        <Link to="/chat" className='chat'>
          <FaComments className='icon' title='Chat' />
        </Link>

        {isLoggedIn ? (
          <Link to="/profile" className='userprofile'>
            <FaUserCircle className='icon' title='Profile' />
          </Link>
        ) : (
          <Link to="/login" className='userprofile'>
            <FaUserCircle className='icon' title='Login / Signup' />
          </Link>
        )}

      </div>
    </div>
  );
};

export default Navbar;
