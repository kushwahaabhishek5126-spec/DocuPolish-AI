import React from 'react';
import { ScanLine } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary-600 p-2 rounded-lg">
            <ScanLine className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">DocuPolish <span className="text-primary-600">AI</span></h1>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-sm font-medium text-slate-500">
          <span>Auto-Deskew</span>
          <span>•</span>
          <span>Clean & Sharpen</span>
          <span>•</span>
          <span>Preserve Signatures</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
