
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto bg-white shadow-2xl relative border-x border-amber-50">
      <header className="bg-gradient-to-r from-orange-600 to-red-600 text-white p-1.5 px-3 sticky top-0 z-50 shadow-sm flex items-center justify-between">
        <h1 className="flex items-center gap-2">
          <span className="bungee text-sm tracking-tighter">SO HUNGRY</span>
          <span className="text-[7px] uppercase tracking-[0.3em] font-black opacity-60 border-l border-white/20 pl-2">Galvin's Lobangs</span>
        </h1>
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
        </div>
      </header>
      
      <main className="flex-1 p-3 pb-20 bg-amber-50/10">
        {children}
      </main>

      <footer className="p-3 text-center text-amber-900/20 text-[7px] border-t border-amber-50 bg-white">
        <p className="font-black uppercase tracking-[0.2em]">"Aiyo, just eat only lah." &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
};

export default Layout;
