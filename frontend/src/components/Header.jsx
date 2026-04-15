import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { clearStoredUser, getStoredUser, subscribeToStoredUser } from '../lib/auth';

const navLinkClassName = ({ isActive }) =>
  `hover:text-scholarly-dark transition-colors border-b-2 ${
    isActive ? 'border-scholarly-dark text-scholarly-dark' : 'border-transparent'
  }`;

const Header = () => {
  const [user, setUser] = useState(() => getStoredUser());
  const navigate = useNavigate();

  useEffect(() => subscribeToStoredUser(setUser), []);

  const handleLogout = () => {
    clearStoredUser();
    navigate('/login');
  };

  return (
    <header className="flex items-center justify-between px-8 py-4 bg-white shadow-sm font-sans z-50">
      <div className="flex items-center space-x-12">
        <Link to="/" className="text-2xl font-bold text-scholarly-dark tracking-tight">Scholarly</Link>
        <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
          <NavLink to="/" end className={navLinkClassName}>Categories</NavLink>
          <NavLink to="/my-learning" className={navLinkClassName}>My Learning</NavLink>
          <Link to="/" className="hover:text-scholarly-dark transition-colors border-b-2 border-transparent">Teach</Link>
          <Link to="/" className="hover:text-scholarly-dark transition-colors border-b-2 border-transparent">Resources</Link>
        </nav>
      </div>
      <div className="flex items-center space-x-6 text-sm font-medium">
        {user ? (
          <>
            <div className="text-right hidden sm:block">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">Signed In</p>
              <p className="text-scholarly-dark font-semibold">{user.name}</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="bg-scholarly-dark text-white px-6 py-2.5 rounded-md hover:bg-opacity-90 transition-all font-semibold"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-slate-600 hover:text-scholarly-dark transition-colors">Login</Link>
            <Link to="/signup" className="bg-scholarly-dark text-white px-6 py-2.5 rounded-md hover:bg-opacity-90 transition-all font-semibold">
              Join Now
            </Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
