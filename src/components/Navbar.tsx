import React from 'react';
import { NavLink } from 'react-router-dom';
import { Search, Bell, User } from 'lucide-react';
import clsx from 'clsx';
import { useAppStore } from '../store';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const unlockedCount = useAppStore(state => state.unlockedEpisodes.length);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={clsx(
        'fixed top-0 w-full z-50 transition-colors duration-300 px-4 md:px-12 py-4 flex items-center justify-between',
        isScrolled ? 'bg-netflix-black bg-opacity-95' : 'bg-transparent bg-gradient-to-b from-black/80 to-transparent'
      )}
    >
      <div className="flex items-center gap-8">
        <NavLink to="/" className="text-netflix-red font-bold text-3xl tracking-tighter cursor-pointer hover:scale-105 transition-transform">
          MEMEFLIX
        </NavLink>
        <div className="hidden md:flex gap-6 text-sm text-gray-200 font-medium">
          <NavLink to="/" className={({isActive}) => clsx("hover:text-gray-400 transition", isActive && "font-bold text-white")}>Home</NavLink>
          <NavLink to="/series" className="hover:text-gray-400 transition">Series</NavLink>
          <NavLink to="/new" className="hover:text-gray-400 transition">New & Popular</NavLink>
          <NavLink to="/list" className="hover:text-gray-400 transition">My List</NavLink>
        </div>
      </div>

      <div className="flex items-center gap-6 text-white">
        <Search className="w-5 h-5 cursor-pointer hover:text-gray-300" />
        <div className="relative">
             <Bell className="w-5 h-5 cursor-pointer hover:text-gray-300" />
        </div>
        <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center font-bold">
                <User size={18} />
            </div>
             <span className="hidden md:block text-xs font-medium group-hover:underline">
                Unlocked: {unlockedCount}
             </span>
        </div>
      </div>
    </nav>
  );
};
