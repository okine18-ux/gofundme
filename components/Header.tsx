import React, { useState } from 'react';
import { Search, ChevronDown, Menu, X } from 'lucide-react';
import Button from './Button';

interface HeaderProps {
  onStartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onStartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const Logo = () => (
    <div className="gofundme-box flex justify-center pointer-events-none select-none">
      <img 
        className="gofundme-logo !w-[130px] lg:!w-[150px]" 
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/GoFundMe_logo.svg/2560px-GoFundMe_logo.svg.png" 
        alt="GoFundMe Logo" 
      />
    </div>
  );

  return (
    <header className="sticky top-0 z-50 bg-white py-3 lg:py-2 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.1)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-6">
        {/* Mobile Header Layout (Search Left, Logo Center, Menu Right) */}
        <div className="flex lg:hidden justify-between items-center h-12 relative">
          
          {/* Left: Search Icon */}
          <button className="text-gray-800 p-1">
            <Search className="w-6 h-6" strokeWidth={2} />
          </button>

          {/* Center: Logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[50%]">
             <Logo />
          </div>

          {/* Right: Menu Icon */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-800 p-1 focus:outline-none"
          >
            {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Desktop Header Layout */}
        <div className="hidden lg:flex justify-between items-center h-14">
          
          {/* Left: Navigation */}
          <div className="flex items-center gap-8 text-[15px]">
            <button className="flex items-center gap-3 text-gray-700 hover:text-black font-medium">
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
            
            <div className="relative group cursor-pointer flex items-center gap-1 text-gray-700 hover:text-black font-medium">
               Donate <ChevronDown className="w-3 h-3" />
            </div>

            <div className="relative group cursor-pointer flex items-center gap-1 text-gray-700 hover:text-black font-medium">
               Fundraise <ChevronDown className="w-3 h-3" />
            </div>
          </div>

          {/* Center: Logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[50%]">
             <Logo />
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-6 text-[15px]">
            <div className="hidden lg:flex items-center gap-6">
              <div className="relative group cursor-pointer flex items-center gap-1 text-gray-700 hover:text-black font-medium">
                 About <ChevronDown className="w-3 h-3" />
              </div>
              <a href="#" className="font-medium text-gray-700 hover:text-black">Sign in</a>
            </div>
            
            <Button 
              onClick={onStartClick}
              variant="outline" 
              size="sm" 
              className="hidden sm:inline-flex !rounded-xl !border-gray-300 !text-gray-900 !font-bold hover:!bg-gray-50 !px-5 !py-2"
            >
              Start a GoFundMe
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white fixed inset-0 top-[60px] z-50 overflow-y-auto pb-20 px-4">
          <div className="flex flex-col space-y-4 pt-4">
            <div className="relative">
              <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <input className="w-full bg-gray-100 rounded-full py-3 pl-10 pr-4 outline-none font-medium" placeholder="Search" />
            </div>
            <a href="#" className="text-lg font-medium text-gray-900 py-3 border-b border-gray-100 flex justify-between">
              Donate <ChevronDown className="w-5 h-5 text-gray-400" />
            </a>
            <a href="#" className="text-lg font-medium text-gray-900 py-3 border-b border-gray-100 flex justify-between">
              Fundraise <ChevronDown className="w-5 h-5 text-gray-400" />
            </a>
            <a href="#" className="text-lg font-medium text-gray-900 py-3 border-b border-gray-100">About</a>
            <a href="#" className="text-lg font-medium text-gray-900 py-3 border-b border-gray-100">Sign in</a>
            <div className="pt-4">
              <Button 
                onClick={() => {
                  setIsMenuOpen(false);
                  onStartClick();
                }}
                fullWidth 
                size="lg" 
                className="!bg-[#02a95c]"
              >
                Start a GoFundMe
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;