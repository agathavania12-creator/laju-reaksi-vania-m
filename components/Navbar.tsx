
import React from 'react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: 'fa-house' },
    { id: 'materi', label: 'Materi', icon: 'fa-book-open' },
    { id: 'simulasi', label: 'Virtual Lab', icon: 'fa-flask' },
    { id: 'game', label: 'Game', icon: 'fa-gamepad' },
    { id: 'quiz', label: 'Quiz', icon: 'fa-list-check' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setActiveTab('home')}
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <i className="fa-solid fa-atom"></i>
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">LajuReaksi<span className="text-indigo-600">Pro</span></span>
        </div>
        
        <div className="flex items-center gap-1 sm:gap-4 overflow-x-auto pb-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm font-medium whitespace-nowrap
                ${activeTab === tab.id 
                  ? 'bg-indigo-600 text-white' 
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
            >
              <i className={`fa-solid ${tab.icon} ${activeTab === tab.id ? '' : 'opacity-70'}`}></i>
              <span className="hidden md:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
