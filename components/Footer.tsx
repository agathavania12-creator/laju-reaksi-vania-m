
import React from 'react';

interface FooterProps {
  author: string;
}

const Footer: React.FC<FooterProps> = ({ author }) => {
  return (
    <footer className="bg-white border-t border-slate-200 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-100 rounded flex items-center justify-center text-indigo-600 font-bold">
            <i className="fa-solid fa-atom text-sm"></i>
          </div>
          <span className="font-bold text-slate-900">LajuReaksi<span className="text-indigo-600">Pro</span></span>
        </div>
        
        <div className="text-slate-500 text-sm font-medium">
          &copy; 2024 dikembangkan oleh <span className="text-slate-900 font-bold">{author}</span>
        </div>

        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-all">
            <i className="fa-brands fa-instagram"></i>
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-all">
            <i className="fa-brands fa-linkedin-in"></i>
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-all">
            <i className="fa-solid fa-envelope"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
