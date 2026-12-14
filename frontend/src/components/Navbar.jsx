import React from 'react';
import { NavLink } from 'react-router-dom';
import { LogOut } from 'lucide-react';

export default function Navbar() {
  const navItemClass = ({ isActive }) => 
    `relative px-1 py-5 text-sm font-medium transition-colors cursor-pointer ${isActive ? 'text-textBright' : 'text-textMuted hover:text-textBright'}`;

  return (
    <nav className="flex items-center justify-between px-8 border-b border-borderDark bg-[#0A0D15] sticky top-0 z-50">
      <div className="flex items-center gap-10">
        <div className="font-display font-bold text-xl tracking-tight">
          IntelliGrant<span className="text-primaryBlue">.ai</span>
        </div>
        <div className="flex items-center gap-6">
          <NavLink to="/dashboard" className={navItemClass}>
            {({ isActive }) => (
              <>
                Dashboard
                {isActive && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primaryBlue"></div>}
              </>
            )}
          </NavLink>
          <NavLink to="/evaluate" className={navItemClass}>
            {({ isActive }) => (
              <>
                Evaluate
                {isActive && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primaryBlue"></div>}
              </>
            )}
          </NavLink>
          <NavLink to="/batch-ranking" className={navItemClass}>
            {({ isActive }) => (
              <>
                Batch Ranking
                {isActive && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primaryBlue"></div>}
              </>
            )}
          </NavLink>
          {/* <NavLink to="/settings" className={navItemClass}>
            {({ isActive }) => (
              <>
                Settings
                {isActive && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primaryBlue"></div>}
              </>
            )}
          </NavLink> */}
        </div>
      </div>
      {/* <div className="flex items-center gap-4">
        <LogOut className="text-textMuted cursor-pointer hover:text-textBright" size={20} />
        <div className="w-8 h-8 rounded-full overflow-hidden bg-borderDark cursor-pointer ring-2 ring-transparent hover:ring-borderLight transition-all">
          <img src="https://ui-avatars.com/api/?name=User&background=1E2532&color=fff" alt="User Avatar" className="w-full h-full object-cover" />
        </div>
      </div> */}
    </nav>
  );
}
