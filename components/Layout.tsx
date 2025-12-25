
import React, { ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAVIGATION } from '../constants';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0 md:pl-64 soft-gradient">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-stone-100 shadow-sm z-30">
        <div className="p-8">
          <h1 className="text-2xl font-serif font-bold text-brand-900 tracking-tight">
            Life Focus <span className="text-brand-500">Society</span>
          </h1>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {NAVIGATION.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'bg-brand-50 text-brand-900 font-semibold'
                    : 'text-stone-500 hover:bg-stone-50 hover:text-stone-700'
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="p-6 border-t border-stone-50">
          <div className="flex items-center space-x-3 p-2 bg-stone-50 rounded-2xl">
            <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center">
              <span className="text-brand-900 font-bold">JD</span>
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-stone-900 truncate">John Doe</p>
              <p className="text-xs text-stone-500 truncate">Member</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Top Header for Mobile */}
      <header className="md:hidden sticky top-0 bg-white/80 backdrop-blur-md border-b border-stone-100 px-6 py-4 flex justify-between items-center z-20">
        <h1 className="text-xl font-serif font-bold text-brand-900">Life Focus Society</h1>
        <button className="p-2 text-stone-600 hover:text-brand-700 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
          </svg>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 max-w-6xl mx-auto w-full">
        {children}
      </main>

      {/* Bottom Navigation for Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-stone-100 flex justify-around items-center px-2 py-2 z-20 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] h-20">
        {NAVIGATION.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className="flex-1 max-w-[85px] h-full"
          >
            {({ isActive }) => (
              <div className="flex flex-col items-center justify-center h-full w-full relative group">
                {/* Subtle Top Active Bar */}
                <div className={`absolute top-0 w-8 h-1 rounded-b-full bg-brand-500 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] transform ${
                  isActive ? 'translate-y-0 opacity-100 scale-x-100' : '-translate-y-2 opacity-0 scale-x-0'
                }`} />

                {/* Background Pill Glow */}
                <div className={`absolute inset-x-2 inset-y-2.5 rounded-2xl transition-all duration-500 ease-out ${
                  isActive ? 'bg-brand-50/80 scale-100' : 'bg-transparent scale-90 opacity-0'
                }`} />

                {/* Icon Animation: Smooth scale-up and color shift to #D2042D */}
                <div className={`relative z-10 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] transform ${
                  isActive ? 'scale-110 -translate-y-1.5 text-brand-500' : 'scale-100 translate-y-0 text-stone-400'
                }`}>
                  {React.cloneElement(item.icon as React.ReactElement<any>, {
                    className: "w-6 h-6"
                  })}
                </div>

                {/* Label Animation: Subtle Fade-in and slide up */}
                <span className={`relative z-10 text-[9px] font-bold uppercase tracking-[0.15em] mt-0.5 transition-all duration-500 delay-75 ease-out ${
                  isActive 
                    ? 'opacity-100 translate-y-0 text-brand-900' 
                    : 'opacity-0 translate-y-1 text-stone-400'
                }`}>
                  {item.label}
                </span>

                {/* Passive/Inactive state label (extremely subtle if you want them always visible) */}
                {!isActive && (
                   <span className="absolute bottom-2 text-[8px] font-bold uppercase tracking-wider text-stone-300 opacity-20">
                     {item.label}
                   </span>
                )}

                {/* Pulse Interaction Effect */}
                {isActive && (
                  <div className="absolute inset-0 bg-brand-500/5 rounded-2xl animate-pulse pointer-events-none" />
                )}
              </div>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
