
import React from 'react';
import { AppView } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: AppView;
  setActiveView: (view: AppView) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <i className="fas fa-magic text-xl"></i>
            </div>
            <h1 className="text-xl font-bold text-gray-900 font-serif">Mirror of Truth</h1>
          </div>
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => setActiveView(AppView.DASHBOARD)}
              className={`text-sm font-bold transition-all ${activeView === AppView.DASHBOARD ? 'text-indigo-600 border-b-2 border-indigo-600 pb-1' : 'text-gray-400 hover:text-gray-600'}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => setActiveView(AppView.MIRROR)}
              className={`text-sm font-bold transition-all ${activeView === AppView.MIRROR ? 'text-indigo-600 border-b-2 border-indigo-600 pb-1' : 'text-gray-400 hover:text-gray-600'}`}
            >
              Visual Reflection
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        {children}
      </main>

      <footer className="bg-white border-t py-8">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-gray-400 text-sm font-medium italic">"The truth is rarely loud, but it is always there."</p>
        </div>
      </footer>

      {/* Mobile Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-4 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button onClick={() => setActiveView(AppView.DASHBOARD)} className={`flex flex-col items-center space-y-1 transition-colors ${activeView === AppView.DASHBOARD ? 'text-indigo-600' : 'text-gray-400'}`}>
          <i className="fas fa-th-large text-lg"></i>
          <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
        </button>
        <button onClick={() => setActiveView(AppView.MIRROR)} className={`flex flex-col items-center space-y-1 transition-colors ${activeView === AppView.MIRROR ? 'text-indigo-600' : 'text-gray-400'}`}>
          <i className="fas fa-eye text-lg"></i>
          <span className="text-[10px] font-bold uppercase tracking-widest">Mirror</span>
        </button>
      </div>
    </div>
  );
};

export default Layout;
