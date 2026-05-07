import Link from 'next/link';
import React from 'react';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur-md">
      <div className="navbar max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">

        {/* Navbar Start: Navigation & Mobile Menu */}
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle hover:bg-white/10 text-white"
              aria-label="Menu"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-10 p-2 shadow-2xl bg-[#1a1a1a] border border-white/10 rounded-xl w-52 text-gray-200"
            >
              <li><Link href="/">Homepage</Link></li>
              <li><Link href="/messages">Messages</Link></li>
              <li><Link href="/contacts">Contacts</Link></li>
              <li><Link href="/settings">Settings</Link></li>
            </ul>
          </div>
        </div>

        {/* Navbar Center: Branding */}
        <div className="navbar-center">
          <Link href="/" className="btn btn-ghost normal-case text-2xl font-bold tracking-tight text-white italic">
            CHIT<span className="text-primary">CHAT</span>
          </Link>
        </div>

        {/* Navbar End: Actions & Profile */}
        <div className="navbar-end gap-2">
          {/* Search Button */}
          <button className="btn btn-ghost btn-circle hover:bg-white/10 text-white hidden md:flex">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          {/* Notifications */}
          <button className="btn btn-ghost btn-circle hover:bg-white/10 text-white">
            <div className="indicator">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="badge badge-xs badge-primary indicator-item border-none"></span>
            </div>
          </button>

          {/* User Profile Avatar */}
          <div className="dropdown dropdown-end ml-2">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar online">
              <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
              </div>
            </div>
            <ul tabIndex={0} className="mt-3 z-10 p-2 shadow-2xl menu menu-sm dropdown-content bg-[#1a1a1a] border border-white/10 rounded-xl w-52 text-gray-200">
              <li><Link href="/profile">Profile Settings</Link></li>
              <li><button className="text-error">Logout</button></li>
            </ul>
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;