import React from 'react';

function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-5 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">FakePay Detector</h1>
          <p className="text-sm text-slate-500 mt-1">
            Fake payment screenshot detection 
          </p>
        </div>

        
      </div>
    </header>
  );
}

export default Header;