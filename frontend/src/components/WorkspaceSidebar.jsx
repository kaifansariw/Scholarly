import React, { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Book, Heart, History, Settings } from 'lucide-react';
import { getStoredUser, subscribeToStoredUser } from '../lib/auth';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/my-learning', label: 'My Learning', icon: Book },
  { to: '/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/history', label: 'History', icon: History },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const baseLinkClassName = 'flex items-center space-x-3 px-4 py-3 rounded-md text-sm font-medium transition-colors';
const activeLinkClassName = 'bg-scholarly-light text-scholarly-dark font-semibold';
const inactiveLinkClassName = 'text-slate-500 hover:bg-slate-50 hover:text-scholarly-dark';

const WorkspaceSidebar = () => {
  const [user, setUser] = useState(() => getStoredUser());
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => subscribeToStoredUser(setUser), []);

  const handleExploreCourses = () => {
    const coursesSection = document.getElementById('courses-section');

    if (location.pathname === '/' && location.hash === '#courses' && coursesSection) {
      coursesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    navigate('/#courses');
  };

  return (
    <aside className="w-64 border-r border-slate-200 bg-white hidden lg:flex flex-col h-full min-h-screen">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'Academic Workspace')}&background=0D8ABC&color=fff`}
              alt="Avatar"
            />
          </div>
          <div>
            <h3 className="font-bold text-scholarly-dark text-sm">{user?.name || 'Academic Workspace'}</h3>
            <p className="text-xs text-slate-500">{user ? `${user.role} account` : 'Intellectual Growth'}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleExploreCourses}
          className="block w-full bg-scholarly-dark text-white font-bold py-3 rounded-md hover:bg-opacity-90 transition-all text-sm shadow-sm mb-8 text-center"
        >
          EXPLORE COURSES
        </button>

        <nav className="space-y-1">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `${baseLinkClassName} ${isActive ? activeLinkClassName : inactiveLinkClassName}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default WorkspaceSidebar;
